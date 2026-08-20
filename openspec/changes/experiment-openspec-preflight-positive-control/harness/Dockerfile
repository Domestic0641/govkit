FROM node:22-bookworm-slim

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates git strace \
 && rm -rf /var/lib/apt/lists/*

ENTRYPOINT ["/runner/container-entrypoint.sh"]
