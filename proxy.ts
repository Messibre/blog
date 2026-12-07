import { NextResponse, type NextRequest } from "next/server";

// Content negotiation for agents: `/posts/<slug>.md` and `Accept: text/markdown`
// both return a clean markdown version of the page.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const wantsMarkdown = (request.headers.get("accept") ?? "")
    .toLowerCase()
    .includes("text/markdown");

  const explicitMarkdown = pathname.match(/^\/posts\/([^/]+)\.md$/);
  if (explicitMarkdown) {
    const url = request.nextUrl.clone();
    url.pathname = `/md/posts/${explicitMarkdown[1]}`;
    return NextResponse.rewrite(url);
  }

  if (wantsMarkdown) {
    const post = pathname.match(/^\/posts\/([^/]+)$/);
    if (post) {
      const url = request.nextUrl.clone();
      url.pathname = `/md/posts/${post[1]}`;
      return NextResponse.rewrite(url);
    }

    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/llms.txt";
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/posts/:slug"],
};
