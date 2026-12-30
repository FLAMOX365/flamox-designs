#!/usr/bin/env bash
# Repeats a command that depends on the network, up to three times. Use it only for commands that are safe to repeat.
set -uo pipefail

for attempt in 1 2 3; do
    "$@" && exit 0
    status=$?
    if [ "$attempt" -lt 3 ]; then
        echo "::warning::Attempt $attempt of 3 failed, trying again: $*"
        sleep "$((attempt * ${RETRY_DELAY_SECONDS:-15}))"
    fi
done
exit "$status"
