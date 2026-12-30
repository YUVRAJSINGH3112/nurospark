import { redirectStory } from "@/lib/redirect-story";

export function GET(request: Request) {
  return redirectStory(request, "blogs");
}
