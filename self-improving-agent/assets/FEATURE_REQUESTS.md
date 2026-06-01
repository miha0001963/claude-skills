# Feature Requests — self-improving-agent Skill

This file tracks requested enhancements, missing capabilities, and recurring pain points observed during skill runs. It is the canonical backlog for the skill-creator improvement cycle. Entries are added by agents or humans when a gap is identified; the skill-creator skill reads this file when optimizing or extending the skill.

---

## Entry Format

Each entry uses the following fields. Copy the template block and fill in every field.

```
### [FRQ-YYYYMMDD-NNN] Short Title

| Field          | Value |
|----------------|-------|
| Logged         | YYYY-MM-DD |
| Priority       | Low / Medium / High / Critical |
| Status         | Open / In Progress / Done / Rejected |
| Area           | e.g. prompting, memory, tooling, eval, orchestration |

**Summary:** One sentence describing the requested capability or fix.

**What Was Asked:**
> Exact quote or close paraphrase of the user request or agent observation that surfaced this gap.

**Why It Matters:**
Explain the impact — what breaks, degrades, or becomes manual without this feature.

**Workaround (if any):**
Describe any interim steps a user or agent can take until this is resolved. If none, write `None`.
```

---

## Entries

### [FRQ-20260601-001] Support multi-turn eval harness for skill regression testing

| Field          | Value |
|----------------|-------|
| Logged         | 2026-06-01 |
| Priority       | High |
| Status         | Open |
| Area           | eval |

**Summary:** The skill currently runs single-turn evals; it cannot test skills that depend on conversation history or stateful tool sequences.

**What Was Asked:**
> "Can you run an eval that simulates a back-and-forth where the agent refines its answer based on follow-up questions?"

**Why It Matters:**
Many real-world skill invocations span multiple turns (e.g. clarifying questions before executing). Single-turn evals miss regressions in turn-handling logic, leading to false-green eval suites and undetected breakage in production skill runs.

**Workaround (if any):**
Manually script a multi-turn conversation in a scratch file and observe outputs by hand before promoting a skill change.
