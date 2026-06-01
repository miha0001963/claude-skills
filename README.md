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
| [self-improving-agent](./self-improving-agent/) | Log errors, corrections, and knowledge gaps; promotes learnings to CLAUDE.md |
| [instagram-thread-carousel](./instagram-thread-carousel/) | Turn a text thread into Instagram carousel slide images styled like tweet screenshots |
| [x-poster](./x-poster/) | Post to X (Twitter) via the official API using OAuth 1.0a — no browser needed |

## References

Tools and apps worth knowing about (not Claude skills, but related):

| Name | Link | Description |
|------|------|-------------|
| OpenClicky | [jasonkneen/openclicky](https://github.com/jasonkneen/openclicky) | Native macOS menu-bar AI companion with voice, screen-awareness, agent spawning, and computer-use |
