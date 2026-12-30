import { submitOfficial } from "@/lib/official";
import { files } from "./files";

const failure = (error: string, status = 400) => Response.json({ error }, { status });
const unavailable = "NuroSpark couldn’t confirm this request. Please try again in a moment.";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || !URL.canParse(origin) || new URL(origin).host !== host ||
      request.headers.get("sec-fetch-site") === "cross-site") {
    return failure("Please use the form on the NuroSpark website.", 403);
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json" ||
      Number(request.headers.get("content-length")) > 4096) {
    return failure("Invalid request.");
  }
  const data = await request.json().catch(() => null);
  if (data?.action !== "subscribe" && data?.action !== "book") return failure("Unknown request.");

  const email = typeof data.email === "string" ? data.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return failure("Enter a valid email address.");
  }

  const isBook = data.action === "book";
  const fields: Record<string, string> = { email };
  if (isBook) {
    if (typeof data.id !== "string" || !Object.hasOwn(files, data.id)) return failure("Select a book.");
    const name = typeof data.name === "string" ? data.name.trim() : "";
    const phone = typeof data.phone === "string" ? data.phone.trim() : "";
    if (!name || name.length > 120) return failure("Enter your name.");
    if (!/^\+?[\d ()-]{7,22}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
      return failure("Enter a valid phone number.");
    }
    fields.name = name;
    fields.phone = phone;
    fields.ebookFile = files[data.id as keyof typeof files];
  }

  try {
    const response = isBook
      ? await submitOfficial("/e-books", "/ebooks/store", fields)
      : await submitOfficial("/blogs", "/newsletter/subscribe", fields);
    // The existing newsletter endpoint may redirect to the form after POST.
    // A redirect alone cannot confirm that the email was subscribed.
    if (!isBook && [302, 303].includes(response.status) &&
        /^https:\/\/www\.nurospark\.com\/blogs(?:$|#)/.test(response.headers.get("location") ?? "")) {
      return Response.json({ pending: true });
    }
    const result = await response.json().catch(() => null);
    if (response.status === 422) {
      return failure("Please check your details. You may already be registered.", 422);
    }
    if (!response.ok || !result || result.success === false || result.status === false ||
        result.status === "error" || result.errors || result.error ||
        !(result.success || result.message || result.status === "success")) {
      return failure(unavailable, 502);
    }
    return Response.json(isBook ? { file: fields.ebookFile } : { subscribed: true });
  } catch {
    return failure(unavailable, 502);
  }
}
