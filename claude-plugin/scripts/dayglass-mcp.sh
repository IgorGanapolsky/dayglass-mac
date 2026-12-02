#!/bin/sh
# Starts the Dayglass MCP server that ships inside the Dayglass Mac app.
#
# What this script does, and nothing else:
# 1. Looks for Dayglass.app in /Applications, /Applications/Setapp and ~/Applications.
# 2. Picks the Python that Dayglass itself uses (the one inside the app first).
# 3. Runs `python3 -m dayglass mcp` from the app over stdin and stdout.
# It downloads nothing, installs nothing, changes no settings and opens no network connection.
# The server reads the Dayglass database on this Mac (~/.dayglass) and answers Claude's tool calls.

resources=""
for app in "/Applications/Dayglass.app" "/Applications/Setapp/Dayglass.app" \
           "$HOME/Applications/Dayglass.app" "$HOME/Applications/Setapp/Dayglass.app"; do
  if [ -f "$app/Contents/Resources/dayglass/mcp_server.py" ]; then
    resources="$app/Contents/Resources"
    break
  fi
done

if [ -z "$resources" ]; then
  echo "Dayglass is not installed on this Mac. Install it from https://dayglass.io, open it once, then restart Claude." >&2
  exit 1
fi

# The Mac App Store version keeps its data inside its own container. A DAYGLASS_HOME you set yourself wins.
if [ -z "${DAYGLASS_HOME:-}" ] && [ ! -d "$HOME/.dayglass" ] && [ -d "$HOME/Library/Containers/com.iganapolsky.dayglass/Data/.dayglass" ]; then
  DAYGLASS_HOME="$HOME/Library/Containers/com.iganapolsky.dayglass/Data/.dayglass"
  export DAYGLASS_HOME
fi

PYTHONPATH="$resources"
PYTHONDONTWRITEBYTECODE=1
export PYTHONPATH PYTHONDONTWRITEBYTECODE

for py in "$resources/python/bin/python3" \
          "$HOME/Library/Application Support/Dayglass/python/bin/python3" \
          "$HOME/.local/bin/dayglass-mcp" \
          /opt/homebrew/bin/python3 /usr/local/bin/python3 /usr/bin/python3; do
  if [ -x "$py" ]; then
    case "$py" in
      */dayglass-mcp) exec "$py" ;;
      *) exec "$py" -m dayglass mcp ;;
    esac
  fi
done

echo "Dayglass is installed but no Python was found to start its MCP server. Open Dayglass once so it can finish setup, then restart Claude." >&2
exit 1
