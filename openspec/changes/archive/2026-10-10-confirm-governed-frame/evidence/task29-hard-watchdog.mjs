// Change-local apparatus for the three separately authorized Task 29 canaries.
// The caller supplies the Paseo dispatch, wait, stop, and inspect operations.
export class HardWatchdog {
  constructor({ deadlineMs, dispatch, wait, cancel, inspect, cleanupMs = 10000, now = () => Date.now() }) {
    if (!Number.isSafeInteger(deadlineMs) || deadlineMs < 1 || !Number.isSafeInteger(cleanupMs) || cleanupMs < 1) throw new Error('watchdog-limit-invalid');
    for (const operation of [dispatch, wait, cancel, inspect]) if (typeof operation !== 'function') throw new Error('watchdog-operation-missing');
    Object.assign(this, { deadlineMs, cleanupMs, dispatch, wait, cancel, inspect, now });
    this.terminal = null;
  }

  async runTurn(input) {
    if (this.terminal) throw new Error('watchdog-session-terminal');
    const startedAt = this.now();
    let timer;
    const deadline = new Promise((resolve) => { timer = setTimeout(() => resolve({ kind: 'deadline' }), this.deadlineMs); });
    const work = (async () => {
      const dispatchResult = await this.dispatch(input);
      if (this.terminal) return { kind: 'late-dispatch' };
      const waitResult = await this.wait(dispatchResult);
      const observed = await this.inspect(dispatchResult);
      return { kind: 'wait', dispatchResult, waitResult, observed };
    })();
    // A late rejection must be observed even when the deadline won the race.
    work.catch(() => {});
    let result;
    try { result = await Promise.race([work, deadline]); }
    catch (error) { clearTimeout(timer); this.terminal = { kind: 'dispatch-or-wait-failed', reason: error.message, startedAt, endedAt: this.now() }; throw error; }
    clearTimeout(timer);
    if (result.kind === 'wait' && this.now() - startedAt < this.deadlineMs) {
      if (result.waitResult?.status !== 'idle' || result.observed.status !== 'idle') { this.terminal = { kind: 'unverified-completion', observed: result.observed, waitResult: result.waitResult, startedAt, endedAt: this.now() }; return this.terminal; }
      return { kind: 'completed', observed: result.observed, waitResult: result.waitResult, startedAt, endedAt: this.now() };
    }
    this.terminal = { kind: 'deadline', startedAt, endedAt: this.now(), deadlineMs: this.deadlineMs, cleanup: 'pending' };
    const cleanupWork = (async () => {
      try {
        await this.cancel();
        const cleanupEnd = this.now() + this.cleanupMs;
        let observed;
        do {
          observed = await this.inspect();
          if (observed.status === 'idle') return { cleanup: 'verified-idle', observed };
          await new Promise((resolve) => setTimeout(resolve, 100));
        } while (this.now() < cleanupEnd);
        return { cleanup: 'unverified', observed };
      } catch (error) { return { cleanup: `failed:${error.message}` }; }
    })();
    let cleanupTimer;
    const cleanupDeadline = new Promise((resolve) => { cleanupTimer = setTimeout(() => resolve({ cleanup: 'timeout' }), this.cleanupMs); });
    Object.assign(this.terminal, await Promise.race([cleanupWork, cleanupDeadline]));
    clearTimeout(cleanupTimer);
    return this.terminal;
  }
}
