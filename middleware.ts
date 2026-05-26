import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // If authenticated and tries to visit login directly, we can redirect or let pass
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/admin",
    },
  }
);

// Match all routes under admin/dashboard
export const config = {
  matcher: ["/admin/dashboard/:path*"],
};
