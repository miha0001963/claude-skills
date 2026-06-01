# Claude Skills

Custom Claude Code skills for personal use.

## Structure

Each skill lives in its own folder:

```
skills/
└── skill-name/
    └── SKILL.md        # skill definition
    └── ...             # any supporting files
```

## Installing a Skill

To use a skill locally, copy its folder into `~/.claude/skills/`:

```bash
cp -r clone-website ~/.claude/skills/
```

## Skills

| Skill | Description |
|-------|-------------|
| [clone-website](./clone-website/) | Reverse-engineer and clone websites |
| [ecom-ads-skill](./ecom-ads-skill/) | Generate e-commerce ad creatives for Facebook/Instagram |
