import { NextRequest } from "next/server";

export const proxy = (req: NextRequest) => {};

export const config = {
  matcher: "/room/:path*",
};
