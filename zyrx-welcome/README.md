# ZYRX Welcome Bot

A small bot that sends a welcome message when someone joins the ZYRX EFX Discord server.

## Deploy on FadeHost

1. Push this repository to GitHub.
2. On FadeHost, create a new bot from GitHub.
3. Point it at the `zyrx-welcome` folder.
4. Set environment variables: `DISCORD_BOT_TOKEN`, `WELCOME_CHANNEL_ID` (optional, defaults to 1585034208810897518), `RULES_CHANNEL_NAME` (optional).
5. Start.

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your token.
3. `npm start`.

## 24/7

FadeHost runs it 24/7. No VPS needed.
