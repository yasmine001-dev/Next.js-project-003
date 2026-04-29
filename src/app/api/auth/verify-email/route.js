import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.redirect(new URL("/login?error=invalid-token", req.url));
    }

    const user = await User.findOne({ emailVerificationToken: token });

    if (!user) {
      return NextResponse.redirect(new URL("/login?error=invalid-token", req.url));
    }

    // Verify the user
    await User.findByIdAndUpdate(user._id, {
      isEmailVerified: true,
      emailVerificationToken: null, // امسح التوكن
    });

    return NextResponse.redirect(new URL("/login?verified=true", req.url));

  } catch (error) {
    console.error("Verify email error:", error);
    return NextResponse.redirect(new URL("/login?error=server-error", req.url));
  }
}