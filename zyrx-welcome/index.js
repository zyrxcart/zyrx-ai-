/* Official ZYRX EFX welcome channel. Change with the WELCOME_CHANNEL_ID env var if needed. */
const DEFAULT_WELCOME_CHANNEL_ID = "1585034208810897518";
const welcomeChannelId = process.env.WELCOME_CHANNEL_ID || DEFAULT_WELCOME_CHANNEL_ID;
const rulesName = process.env.RULES_CHANNEL_NAME || "rules";

function buildWelcomePayload(member, rules = rulesName) {
  const user = member.user || {};
  const joinedAt = member.joinedAt ? new Date(member.joinedAt) : new Date();
  const joinedUnix = Math.floor(joinedAt.getTime() / 1000);
  const avatar = typeof user.displayAvatarURL === "function" ? user.displayAvatarURL({ size: 256 }) : undefined;
  const embed = {
    title: "Welcome to ZYRX EFX! 🎉",
    description: `Hey ${member}, welcome to the server! We're glad to have you here.`,
    color: 0x9a1126,
    fields: [
      { name: "Member", value: `${user.tag || user.username || "Member"}`, inline: true },
      { name: "User ID", value: String(member.id || user.id || ""), inline: true },
      { name: "Joined", value: `<t:${joinedUnix}:F>`, inline: false },
      { name: "Reminder", value: `Please read the #${rules} channel before chatting.`, inline: false },
    ],
    timestamp: new Date().toISOString(),
  };
  if (avatar) embed.thumbnail = { url: avatar };
  return { content: `Welcome ${member}!`, embeds: [embed] };
}

async function resolveWelcomeChannel(guild, channelId) {
  try {
    const ch = await guild.channels.fetch(channelId);
    if (ch && ch.isTextBased()) return ch;
  } catch (e) {
    console.error(`Welcome channel ${channelId} could not be fetched: ${e && e.message}`);
  }
  try {
    const all = await guild.channels.fetch();
    const found = all.find((c) => c && c.type === 0 && c.name === "welcome" && c.isTextBased());
    if (found) {
      console.log(`Falling back to welcome channel by name: ${found.id} (${found.name})`);
      return found;
    }
  } catch (e) {
    console.error(`Could not list guild channels for fallback: ${e && e.message}`);
  }
  throw new Error(`Welcome channel ${channelId} was not found and no #welcome channel exists.`);
}

async function sendWelcome(member, { channelId = welcomeChannelId, rules = rulesName } = {}) {
  const channel = await resolveWelcomeChannel(member.guild, channelId);
  return channel.send(buildWelcomePayload(member, rules));
}

function startBot() {
  try { require("dotenv").config(); } catch (e) { }
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) throw new Error("Set DISCORD_BOT_TOKEN before starting the welcome bot.");
  const { Client, GatewayIntentBits } = require("discord.js");
  const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });
  client.once("clientReady", () => {
    const resolved = process.env.WELCOME_CHANNEL_ID || DEFAULT_WELCOME_CHANNEL_ID;
    console.log(`Logged in as ${client.user.tag}`);
    console.log(`Configured welcome channel ID: ${resolved}`);
  });
  client.on("guildMemberAdd", async (member) => {
    console.log(`guildMemberAdd received: ${member.user && member.user.tag} (${member.id})`);
    try {
      await sendWelcome(member);
      console.log(`Welcome message sent for ${member.user && member.user.tag}`);
    } catch (e) {
      console.error("Welcome message failed:", e && e.message);
      if (e && e.stack) console.error(e.stack);
    }
  });
  return client.login(token);
}

if (require.main === module) {
  startBot().catch((e) => { console.error("Welcome bot failed to start:", e && e.message); process.exit(1); });
}

module.exports = { DEFAULT_WELCOME_CHANNEL_ID, welcomeChannelId, buildWelcomePayload, sendWelcome, resolveWelcomeChannel };