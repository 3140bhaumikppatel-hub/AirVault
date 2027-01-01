import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import { seedAdmin } from "./config/seedAdmin.js";

const port = Number(process.env.PORT) || 5000;

try {
  await connectDatabase(process.env.MONGODB_URI);
  await seedAdmin();
  app.listen(port, () => console.log(`AirVault API running at http://localhost:${port}`));
} catch (error) {
  console.error("Server startup failed:", error.message);
  process.exit(1);
}
