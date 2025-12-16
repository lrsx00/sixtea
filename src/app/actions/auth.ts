"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { encrypt, SESSION_COOKIE_NAME } from "@/lib/auth";

export type LoginState = {
  error?: string;
};

const initialError = "登录失败，请稍后重试";

export async function loginAction(
  _prevState: LoginState | undefined,
  formData: FormData,
): Promise<LoginState> {
  const password = formData.get("password");

  if (typeof password !== "string" || password.length === 0) {
    return { error: "密码不能为空" };
  }

  const hash = process.env.ADMIN_PASSWORD_HASH;

  if (!hash) {
    return { error: initialError };
  }

  const isValid = await bcrypt.compare(password, hash);

  if (!isValid) {
    return { error: "密码错误" };
  }

  const token = await encrypt({ role: "admin" });
  const cookieStore = cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24, // 24h
  });

  redirect("/admin");
}

export async function logoutAction() {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  redirect("/admin/login");
}


