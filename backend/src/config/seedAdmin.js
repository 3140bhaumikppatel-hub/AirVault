import User from "../models/User.js";

export async function seedAdmin() {
  if (process.env.NODE_ENV === "production") return;
  const email = (process.env.ADMIN_EMAIL || "admin@airvault.local").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || "Admin123!";
  const name = process.env.ADMIN_NAME || "AirVault Admin";
  const existing = await User.findOne({ email }).select("+password");
  if (existing) {
    if (existing.role !== "admin") {
      existing.role = "admin";
      await existing.save();
    }
    return;
  }
  await User.create({ name, email, password, role: "admin" });
  console.log(`Development admin created: ${email}`);
}
