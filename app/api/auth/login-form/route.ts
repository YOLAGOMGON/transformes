import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/lib/user-model";
import { signToken } from "@/lib/auth";

export async function POST(request: Request) {
  const origin = request.headers.get("origin") ?? new URL(request.url).origin;
  if (process.env.NODE_ENV !== "production") {
    console.log(`Login form: origin=${origin} host=${request.headers.get("host")}`);
  }
  const form = await request.formData();
  const email = form.get("email")?.toString().trim().toLowerCase();
  const password = form.get("password")?.toString().trim();

  if (!email || !password) {
    console.log("Login form: datos incompletos");
    return NextResponse.redirect(new URL("/login?error=2", request.url));
  }

  await connectToDatabase();
  const user = await User.findOne({ email });

  if (!user) {
    console.log(`Login form: usuario no existe (${email})`);
    return NextResponse.redirect(new URL("/login?error=1", request.url));
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    console.log(`Login form: contraseña inválida (${email})`);
    return NextResponse.redirect(new URL("/login?error=1", request.url));
  }

  const token = signToken({ userId: user._id.toString(), email: user.email });
  const dashboardUrl = new URL("/dashboard", origin);
  console.log(`Login form: OK (${email}) -> ${dashboardUrl.toString()}`);
  const response = NextResponse.redirect(dashboardUrl, 303);
  response.cookies.set("session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    domain: "localhost",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}
