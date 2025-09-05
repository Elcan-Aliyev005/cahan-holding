import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const isAuth = !!token
    const isAuthPage = req.nextUrl.pathname.startsWith("/giris") || req.nextUrl.pathname.startsWith("/qeydiyyat")
    const isAdminPage = req.nextUrl.pathname.startsWith("/admin")
    const isProfilePage = req.nextUrl.pathname.startsWith("/profil")

    // Redirect authenticated users away from auth pages
    if (isAuthPage && isAuth) {
      return NextResponse.redirect(new URL("/profil", req.url))
    }

    // Redirect unauthenticated users to login
    if ((isAdminPage || isProfilePage) && !isAuth) {
      return NextResponse.redirect(new URL("/giris", req.url))
    }

    // Check admin access
    if (isAdminPage && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/profil", req.url))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: () => true, // Let the middleware function handle the logic
    },
  },
)

export const config = {
  matcher: ["/admin/:path*", "/profil/:path*", "/giris", "/qeydiyyat"],
}
