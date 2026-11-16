// Test reporter for scripts/test-rules.mjs. It writes one JSON line per
// top-level test: { file, name, durationMs, passed }. Node v22 emits no
// file-level event, so a file's time is the sum of these lines.
export default async function* timingReporter(source) {
  for await (const event of source) {
    if ((event.type !== 'test:pass' && event.type !== 'test:fail') || event.data.nesting !== 0) continue;
    const {file, name, details} = event.data;
    yield `${JSON.stringify({file, name, durationMs: details.duration_ms, passed: event.type === 'test:pass'})}\n`;
  }
}
