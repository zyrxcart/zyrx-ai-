const { startBot } = require("./zyrx-welcome/index.js");

startBot().catch((e) => {
  console.error("Welcome bot failed to start:", e && e.message);
  process.exit(1);
});
