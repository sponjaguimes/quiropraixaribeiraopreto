import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/auth";
import { ADMIN_HOSTS } from "@/lib/admin-host";

export function proxy(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const isAdminHost = ADMIN_HOSTS.includes(host);
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (isAdminHost) {
    const url = req.nextUrl.clone();

    if (pathname === "/") {
      url.pathname = "/admin";
    } else if (pathname === "/login") {
      url.pathname = "/admin/login";
    } else if (!pathname.startsWith("/admin")) {
      // Rota desconhecida no subdomínio do painel — deixa 404 naturalmente.
      return NextResponse.next();
    }

    const isLoggedIn = req.cookies.get(ADMIN_COOKIE)?.value === "ok";
    const isLoginPath = url.pathname === "/admin/login";

    if (!isLoginPath && !isLoggedIn) {
      url.pathname = "/admin/login";
    } else if (isLoginPath && isLoggedIn) {
      url.pathname = "/admin";
    }

    return NextResponse.rewrite(url);
  }

  // Domínio do site público: o painel não existe aqui.
  if (pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
