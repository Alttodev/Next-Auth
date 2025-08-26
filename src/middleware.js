import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(request) {
  const session = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isExpired = session?.exp && Date.now() >= session.exp * 1000;

if (!session || isExpired) {
  return NextResponse.redirect(new URL("/", request.url));
}

  const token = session?.accessToken;
  const userId = session?.user?.id;

// Guest
  const restrictedForGuests = ["/dashboard", "/booking"];
  const isRestrictedForGuest = restrictedForGuests.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  // User
  const protectedPaths = ["/dashboard", "/cart", "/about", "/booking"];
  const isProtected = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );


  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

 
  if (userId === "guest" && isRestrictedForGuest) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/cart/:path*", "/about/:path*", "/booking/:path*"],
};
