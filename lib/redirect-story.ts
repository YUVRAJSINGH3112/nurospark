import { NextResponse } from "next/server";
import { officialStory, stories, type Story } from "./reading";

// Several old article slugs contain a literal percent sign or question mark.
// Resolve known titles before forwarding to the publisher.
export function redirectStory(request: Request, section: Story["section"]) {
  const source = new URL(request.url);
  const path = source.pathname.split("/").slice(2).join("/");
  const decode = (value: string) => {
    try {
      return decodeURIComponent(value.replace(/%(?![\da-f]{2})/gi, "%25"));
    } catch {
      return value;
    }
  };
  const slug = decode(path);
  // Next normalises a raw question mark and everything after it as query parameters.
  const story = stories.find((entry) => entry.section === section &&
    (entry.slug === slug || entry.slug.split("?")[0] === slug));
  return NextResponse.redirect(story ? officialStory(story) : new URL("/" + section, request.url));
}
