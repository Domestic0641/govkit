#!/bin/sh
set -eu
cp /auth-source/auth.json /agent-home/auth.json
chmod 600 /agent-home/auth.json
exec "$@"
