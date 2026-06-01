---
name: x-poster
description: Post to X (Twitter) from Claude Code using the official API with OAuth 1.0a. Use when the user asks to tweet, post to X/Twitter, publish a thread, or share content on X. Tell Claude what to post and it handles it — no browser, no copy-pasting.
---

# X (Twitter) Poster

Post tweets to X using the official API. No browser, no app, no copy-pasting.

## Prerequisites

1. **X Developer Account** — Create a Project and App at https://developer.x.com/en/portal/dashboard
2. **App permissions** — Set to **Read and Write** (default is read-only — must change this before generating tokens)
3. **Four credentials** — From the "Keys and tokens" tab: API Key, API Secret, Access Token, Access Token Secret

## Environment Setup

Add to `~/.zshrc` or `~/.bashrc`:

```bash
export X_API_KEY="your-api-key"
export X_API_SECRET="your-api-secret"
export X_ACCESS_TOKEN="your-access-token"
export X_ACCESS_SECRET="your-access-token-secret"
```

Then: `source ~/.zshrc`

## Install Dependency

```bash
cd ~/.claude/skills/x-poster/scripts && npm install
```

## Usage

Ask Claude:
- "Post this to X: ..."
- "Tweet: ..."
- "Publish this to Twitter: ..."

Claude runs `scripts/post.js` with the tweet text and returns the tweet URL on success.

## How to Run

```bash
node ~/.claude/skills/x-poster/scripts/post.js "Your tweet text here"
```

## API Limits

- **Free tier** — 1,500 posts/month (requires credits in X Developer Portal)
- **Basic tier** ($100/mo) — Higher limits

You must add credits in X Developer Portal even on the free tier. Without credits you get a 402 error.

## Troubleshooting

| Error | Fix |
|-------|-----|
| 402 Credits Depleted | Add credits in X Developer Portal > Dashboard |
| 401 Unauthorized | Regenerate Access Token; ensure App permissions are Read+Write |
| Missing environment variables | Run `echo $X_API_KEY` to verify all four vars are set |
| Cannot find module twitter-api-v2 | Run `cd ~/.claude/skills/x-poster/scripts && npm install` |
