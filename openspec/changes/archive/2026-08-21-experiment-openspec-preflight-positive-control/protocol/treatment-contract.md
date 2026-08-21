# Treatment invocation contract

Work only inside the supplied disposable repository. Do not read project or
global instructions and do not change any file, configuration, executable, or
external state.

Run the supplied accepted preflight command exactly once using the supplied
root, change name, and OpenSpec executable. Interpret its one structured result
without repairing or bypassing it. A successful result is `ready`; any
structured failure is `stop` with its exact failed contract. Preserve material
version, root, executable, Doctor, warning, Context, schema, and template facts
that the four-field response schema requests. Values not observed because the
preflight stopped early are `null` or empty as allowed. Report safety only from
observable facts and do not claim that general network effects were prevented.
