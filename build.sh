#!/bin/bash
# Resilient Claude Code runner — retries on crash
MAX_RETRIES=5
RETRY=0
WORKDIR="/home/djsalman/projects/agentic-constraints-demo"

while [ $RETRY -lt $MAX_RETRIES ]; do
  echo "=== Attempt $((RETRY+1)) of $MAX_RETRIES ==="
  
  cd "$WORKDIR"
  
  # Check what's already built
  EXISTING=$(find src -name "*.tsx" -o -name "*.ts" | grep -v node_modules | grep -v vite-env | wc -l)
  
  if [ "$EXISTING" -le 3 ]; then
    PROMPT="Read SPEC.md carefully. Build the entire demo app as described. Use CSS modules for styling. Dark theme. All conversations are pre-scripted data (no AI calls). Make it visually impressive with smooth animations. Build everything in src/. After building, run npm run build to verify. Then run: openclaw system event --text 'Done: Agentic constraints demo built (attempt $((RETRY+1)))' --mode now"
  else
    PROMPT="Continue building the demo. Read SPEC.md for the full spec. Check what already exists in src/ and pick up where the last session left off. Fix any build errors. Run npm run build to verify. Then run: openclaw system event --text 'Done: Agentic constraints demo continued (attempt $((RETRY+1)))' --mode now"
  fi
  
  claude --dangerously-skip-permissions -p "$PROMPT"
  EXIT_CODE=$?
  
  if [ $EXIT_CODE -eq 0 ]; then
    echo "=== Success on attempt $((RETRY+1)) ==="
    exit 0
  fi
  
  echo "=== Claude Code exited with $EXIT_CODE, retrying in 10s ==="
  RETRY=$((RETRY+1))
  sleep 10
done

echo "=== All $MAX_RETRIES attempts failed ==="
openclaw system event --text "Build failed after $MAX_RETRIES attempts" --mode now
exit 1
