import app from "./app.js";
import { env } from "./config/env.js";
import { connectDb } from "./config/db.js";

async function start() {
  await connectDb();
  app.listen(env.port, () => console.log(`API sur http://localhost:${env.port}`));
}

start().catch((err) => {
    console.error(err);
    process.exit(1);
})