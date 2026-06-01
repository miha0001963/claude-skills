# ERRORS.md — Self-Improving Agent Error Log

This file tracks errors encountered during skill runs. Each entry is added when a tool call fails, a skill produces unexpected output, or a recoverable error is caught and handled. The agent reads this file at startup to avoid repeating known mistakes.

## Entry Format

```
### [ERR-YYYYMMDD-XYZ]
- **Logged:** YYYY-MM-DD
- **Priority:** low | medium | high
- **Status:** open | resolved
- **Area:** tool-call | parsing | filesystem | network | logic | other
- **Summary:** One-line description of the problem.
- **Error:** Exact error message or truncated output.
- **Root Cause:** Why it happened.
- **Suggested Fix:** What to do differently next time.
- **Resolved By:** Commit, PR, or note — leave blank if still open.
```

---

## Entries

### [ERR-20260601-A1B]
- **Logged:** 2026-06-01
- **Priority:** medium
- **Status:** resolved
- **Area:** filesystem
- **Summary:** Write tool failed when target directory did not exist.
- **Error:** `ENOENT: no such file or directory, open '/tmp/output/results.json'`
- **Root Cause:** The skill assumed `/tmp/output/` already existed and skipped directory creation before writing the file.
- **Suggested Fix:** Always verify or create the parent directory with `mkdir -p` before calling the Write tool.
- **Resolved By:** Added pre-flight directory check in step 3 of the skill runner.
