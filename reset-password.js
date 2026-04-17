const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

function loadEnv() {
  if (process.env.MONGODB_URI) {
    return;
  }

  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) {
    return;
  }

  const contents = fs.readFileSync(envPath, "utf8");
  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const [key, ...rest] = trimmed.split("=");
    if (!key || rest.length === 0) {
      continue;
    }

    const value = rest.join("=");
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

async function main() {
  loadEnv();
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Falta MONGODB_URI en el entorno o .env.");
  }

  const emailArg = process.argv[2];
  const passwordArg = process.argv[3];
  if (!emailArg || !passwordArg) {
    console.log("Uso: node reset-password.js <email> <nueva_clave>");
    process.exit(1);
  }

  const email = emailArg.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(passwordArg, 10);

  const UserSchema = new mongoose.Schema(
    {
      email: { type: String, required: true },
      passwordHash: { type: String, required: true },
    },
    { versionKey: false }
  );
  const User = mongoose.models.User || mongoose.model("User", UserSchema);

  await mongoose.connect(uri);
  const result = await User.updateOne(
    { email },
    { $set: { passwordHash } }
  );

  if (result.matchedCount === 0) {
    console.log(`No existe el usuario con email: ${email}`);
  } else {
    console.log(`Contraseña actualizada para ${email}`);
  }

  await mongoose.disconnect();
}

main().catch((error) => {
  console.error("Error al actualizar la contraseña:", error);
  process.exit(1);
});
