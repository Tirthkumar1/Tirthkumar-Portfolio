import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales, type Locale } from "@/data/content";

function preferredLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  const match = ranked.find(({ lang }) => (locales as readonly string[]).includes(lang));
  return (match?.lang as Locale) ?? defaultLocale;
}

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}`;
  return NextResponse.redirect(url);
}

// Only the bare root is redirected; /en, /de, PDFs and assets are served as-is.
export const config = { matcher: ["/"] };
