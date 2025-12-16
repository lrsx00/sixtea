import { NextResponse, type NextRequest } from "next/server";
import { decrypt, SESSION_COOKIE_NAME } from "@/lib/auth";

const ADMIN_LOGIN_PATH = "/admin/login";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 只处理 /admin 开头的路径
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await decrypt(token);
  const isLoggedIn = !!session;

  const isLoginPage = pathname === ADMIN_LOGIN_PATH;

  // 未登录访问 admin 其它页面 -> 跳转到登录页
  if (!isLoggedIn && !isLoginPage) {
    const loginUrl = new URL(ADMIN_LOGIN_PATH, request.url);
    return NextResponse.redirect(loginUrl);
  }

  // 已登录访问登录页 -> 跳转到 /admin
  if (isLoggedIn && isLoginPage) {
    const adminUrl = new URL("/admin", request.url);
    return NextResponse.redirect(adminUrl);
  }

  return NextResponse.next();
}

export const config = {
  // 仅匹配 /admin 开头的路由，天然排除 _next、static、api 等路径
  matcher: ["/admin/:path*"],
};