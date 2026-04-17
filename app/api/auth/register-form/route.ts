import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/lib/user-model";
import { signToken } from "@/lib/auth";

export async function POST(request: Request) {
  const origin = request.headers.get("origin") ?? new URL(request.url).origin;
  const form = await request.formData();
  const email = form.get("email")?.toString().trim().toLowerCase();
  const password = form.get("password")?.toString().trim();

  if (!email || !password) {
    return NextResponse.redirect(new URL("/register?error=2", request.url));
  }

  await connectToDatabase();
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return NextResponse.redirect(new URL("/register?error=1", request.url));
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, passwordHash });
  const token = signToken({ userId: user._id.toString(), email: user.email });
  const dashboardUrl = new URL("/dashboard", origin);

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
