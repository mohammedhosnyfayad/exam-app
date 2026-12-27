import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// صفحات تتفتح من غير لوجين
const publicPages = ["/login", "/register", "/forgot-password" , "/forgot-password/new-password" , "/forgot-password/reset-link-sent"];

export async function proxy(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = request.nextUrl;
  const isPublic = publicPages.includes(pathname);

  // 1) مش عامل لوجين
  if (!token) {
    if (isPublic) return NextResponse.next();
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 2) عامل لوجين وفاتح اللوجين أو التسجيل أو الرئيسية
  if (isPublic || pathname === "/") {
    return NextResponse.redirect(new URL("/diplomas", request.url));
  }

  // 3) صفحات الأدمن للأدمن بس
  const role = token.role;
  if (
    pathname.startsWith("/admin") &&
    role !== "ADMIN" &&
    role !== "SUPER_ADMIN"
  ) {
    return NextResponse.redirect(new URL("/diplomas", request.url));
  }

  // 4) كله تمام
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};