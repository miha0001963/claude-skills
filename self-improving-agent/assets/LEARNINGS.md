# LEARNINGS.md

This file captures agent learnings, recurring issues, and behavioral improvements discovered during self-improving-agent runs. The agent reads this file at the start of each session to incorporate past lessons. High-priority or resolved entries may be promoted to CLAUDE.md for permanent retention.

---

## Entry Format

Each entry follows this structure:

**[LRN-YYYYMMDD-###]**
- **Logged:** YYYY-MM-DD
- **Priority:** low | medium | high
- **Status:** pending | resolved
- **Area:** (e.g. tool-use, planning, error-handling, memory, output-format)
- **Summary:** One-line description of the learning
- **Details:** Full context — what happened, why it matters, what was observed
- **Action Taken:** What was done or what should be done (leave blank if pending)

---

## Entries

**[LRN-20260601-001]**
- **Logged:** 2026-06-01
- **Priority:** medium
- **Status:** pending
- **Area:** output-format
- **Summary:** Agent sometimes wraps JSON return values in markdown code fences
- **Details:** When a parent orchestrator calls this agent expecting raw JSON, wrapping the output in triple-backtick code fences causes parse failures. This was observed when the agent described its output before returning it.
- **Action Taken:**

---

## Promoted to CLAUDE.md

Entries listed here have been permanently absorbed into CLAUDE.md and no longer need to be acted on from this file.

| ID | Date Promoted | Summary |
|----|--------------|---------|
| — | — | — |
