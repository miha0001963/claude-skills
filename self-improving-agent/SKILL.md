---
name: self-improving-agent
description: Makes Claude learn from mistakes by logging errors, corrections, and knowledge gaps to structured markdown files in .learnings/. Promotes recurring patterns to CLAUDE.md so Claude never makes the same mistake twice. Use when errors happen, user corrects Claude, or better approaches are discovered.
---

# Self-Improving Agent Skill

## What This Skill Does

This skill gives Claude a persistent memory for mistakes, corrections, and knowledge gaps. Instead of repeating the same errors across sessions, Claude logs structured entries to `.learnings/` and promotes recurring patterns to `CLAUDE.md` so they become permanent project-level guidance.

The skill covers five categories of learning:

1. **Error logging** — capturing bugs, wrong assumptions, and failed approaches with root cause analysis
2. **Correction capture** — recording when the user corrects Claude's output, behavior, or reasoning
3. **Feature request tracking** — preserving user requests that were out of scope or deferred
4. **Knowledge gap detection** — flagging areas where Claude lacked project-specific context
5. **Pattern promotion** — elevating recurring learnings to `CLAUDE.md` so they apply to every future session

---

## Directory Structure

```
.learnings/
├── ERRORS.md           # Bugs, wrong outputs, failed approaches
├── LEARNINGS.md        # Corrections, better approaches, style preferences
└── FEATURE_REQUESTS.md # Deferred or out-of-scope user requests
```

All files are created on first use if they do not exist. The `.learnings/` directory should be committed to the repo so learnings persist across machines and team members.

---

## When to Log an Entry

Claude should invoke this skill (or log directly) whenever:

- A command fails and Claude had to debug it
- The user explicitly corrects Claude's output ("that's wrong", "no, do it this way")
- Claude makes an assumption that turns out to be false
- Claude does not know something project-specific that the user had to explain
- A better approach is discovered after the initial implementation
- The user requests a feature that is out of scope for the current task
- Claude repeats a mistake that has happened before in this project

---

## Log Entry Formats

### ERRORS.md

Each entry captures what went wrong, why, and what the fix was.

```markdown
## [YYYY-MM-DD] <short title>

**Context:** <what Claude was trying to do>
**Error:** <what went wrong — exact error message or description>
**Root Cause:** <why it happened>
**Fix:** <what resolved it>
**Avoid:** <rule to follow next time to prevent recurrence>
**Recurrence Count:** 1
```

Example:

```markdown
## [2026-06-01] Wrong import path for utils module

**Context:** Adding a new helper function import to src/api/routes.ts
**Error:** Module not found: Cannot resolve '../utils/helpers'
**Root Cause:** The utils directory is at src/shared/utils, not src/utils
**Fix:** Changed import to '../../shared/utils/helpers'
**Avoid:** Always check tsconfig.json paths aliases and the actual directory tree before writing import paths in this project.
**Recurrence Count:** 1
```

---

### LEARNINGS.md

Each entry captures a correction, a preference, or a better approach discovered during work.

```markdown
## [YYYY-MM-DD] <short title>

**Category:** correction | preference | approach | context
**Situation:** <what Claude did or assumed>
**Correction:** <what the user said or what was discovered>
**Rule:** <the generalized principle to apply going forward>
**Scope:** file:<path> | module:<name> | project-wide
**Recurrence Count:** 1
```

Example:

```markdown
## [2026-06-01] Use single quotes for all SQL strings

**Category:** preference
**Situation:** Claude used double quotes for SQL string literals
**Correction:** User prefers single quotes consistently; linter enforces it
**Rule:** Always use single quotes for SQL string literals in this codebase.
**Scope:** project-wide
**Recurrence Count:** 1
```

---

### FEATURE_REQUESTS.md

Each entry tracks a feature the user mentioned that was deferred or out of scope.

```markdown
## [YYYY-MM-DD] <feature title>

**Requested By:** user | inferred
**Description:** <what the user wants>
**Context:** <when and why it came up>
**Status:** deferred | out-of-scope | backlog
**Priority:** high | medium | low
**Notes:** <any relevant technical notes or dependencies>
```

Example:

```markdown
## [2026-06-01] Export invoices to CSV

**Requested By:** user
**Description:** Add a button to export the invoices table to a CSV file
**Context:** User mentioned it while reviewing the invoices page; not in current sprint
**Status:** backlog
**Priority:** medium
**Notes:** Would need to wire up a /api/invoices/export endpoint; consider streaming for large datasets
```

---

## When to Promote a Learning to CLAUDE.md

A learning should be promoted from `.learnings/` to `CLAUDE.md` when it meets any of these criteria:

- **Recurrence** — the same mistake or correction appears two or more times in `ERRORS.md` or `LEARNINGS.md` (increment `Recurrence Count` on the existing entry before promoting)
- **Project-wide scope** — the learning applies everywhere in the project, not just one file or module
- **High impact** — the mistake caused significant wasted time or a production issue
- **Explicit user instruction** — the user says "remember this always" or "add this to your permanent rules"

When promoting, add a concise, actionable rule to `CLAUDE.md` under a `## Project Rules` or `## Conventions` section. Cross-reference the source entry:

```markdown
## Project Rules

- Always use single quotes for SQL string literals. (see .learnings/LEARNINGS.md 2026-06-01)
- Import paths for shared utilities use the alias `@shared/` not relative paths. (see .learnings/ERRORS.md 2026-06-01)
```

Do not copy the full log entry into `CLAUDE.md` — keep CLAUDE.md rules brief and actionable.

---

## Execution Steps

When this skill is triggered, Claude should:

1. Identify the category: error, correction, knowledge gap, or feature request.
2. Check whether `.learnings/` exists; create it if not.
3. Check whether the relevant file exists; create it with a header if not.
4. Read the existing file to check if a similar entry already exists (increment `Recurrence Count` if so).
5. Append the new entry using the format above.
6. If `Recurrence Count` reaches 2 or the scope is project-wide, promote to `CLAUDE.md`.
7. Confirm to the user what was logged and whether a promotion occurred.

---

## Notes

- Keep entries factual and brief. The goal is fast future recall, not prose.
- Do not log trivial or one-off issues unlikely to recur.
- If the user corrects the same thing twice, promote immediately without waiting for a third occurrence.
- `.learnings/` should be added to `.gitignore` only if the project is public and entries might contain sensitive context; otherwise commit it.
