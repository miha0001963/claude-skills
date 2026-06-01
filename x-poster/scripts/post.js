#!/usr/bin/env node
const { TwitterApi } = require('twitter-api-v2');

const text = process.argv.slice(2).join(' ');

if (!text) {
  console.error('Usage: node post.js "Your tweet text"');
  process.exit(1);
}

const required = ['X_API_KEY', 'X_API_SECRET', 'X_ACCESS_TOKEN', 'X_ACCESS_SECRET'];
const missing = required.filter(k => !process.env[k]);
if (missing.length) {
  console.error('Missing environment variables:', missing.join(', '));
  console.error('Add them to ~/.zshrc and run: source ~/.zshrc');
  process.exit(1);
}

const client = new TwitterApi({
  appKey: process.env.X_API_KEY,
  appSecret: process.env.X_API_SECRET,
  accessToken: process.env.X_ACCESS_TOKEN,
  accessSecret: process.env.X_ACCESS_SECRET,
});

(async () => {
  try {
    const { data } = await client.v2.tweet(text);
    console.log(`Posted successfully!`);
    console.log(`Tweet URL: https://x.com/i/web/status/${data.id}`);
  } catch (err) {
    const code = err?.code || err?.data?.status;
    if (code === 402) {
      console.error('402: Credits depleted. Add credits at https://developer.x.com/en/portal/dashboard');
    } else if (code === 401) {
      console.error('401: Unauthorized. Regenerate your Access Token and ensure App permissions are set to Read+Write.');
    } else {
      console.error('Error posting tweet:', err?.data || err.message);
    }
    process.exit(1);
  }
})();
