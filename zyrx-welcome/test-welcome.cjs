const { buildWelcomePayload, resolveWelcomeChannel, DEFAULT_WELCOME_CHANNEL_ID } = require(".");

// Fake member to simulate a join event.
function makeFakeMember(tag, id, joinedAt) {
  return {
    id,
    user: { tag, username: tag.split(".")[0], displayAvatarURL: () => undefined },
    joinedAt,
    guild: { name: "ZYRX EFX", channels: { fetch: async () => [] } },
  };
}

async function main() {
  try {
    const member = makeFakeMember("test.user", "787942650296795176", new Date("2026-12-23T12:00:00Z"));
    const payload = buildWelcomePayload(member, "rules");
    console.log(JSON.stringify(payload, null, 2));
  } catch (e) {
    console.error("Test failed:", e && e.message);
    process.exit(1);
  }
}

if (require.main === module) main();
