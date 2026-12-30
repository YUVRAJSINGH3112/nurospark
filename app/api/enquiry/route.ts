import { submitOfficial } from "@/lib/official";

const reject = (message: string, status = 400) => Response.json({message},{status});

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || new URL(origin === "null" ? "https://invalid.invalid" : origin).host !== request.headers.get("host")) return reject("Please use the form on this site.",403);
  if (!request.headers.get("content-type")?.startsWith("application/json") || Number(request.headers.get("content-length")) > 12000) return reject("Invalid request.");
  const body = await request.json().catch(() => null);
  if (!body || !["demo", "contact", "enroll"].includes(body.kind)) return reject("Unknown request.");
  const field = (key:string) => typeof body[key] === "string" ? body[key].trim() as string : "";
  const fullname = field("fullname"), phone = field("phone").replace(/[\s-]/g, "").replace(/^\+91/, ""), email = field("email");
  if (!fullname || fullname.length > 100 || !/^\d{10}$/.test(phone)) return reject("Enter your name and a 10-digit phone number.");
  const fields: Record<string,string> = {fullname,phone};
  let endpoint = "/contact/store";
  if (body.kind === "enroll" && !field("course")) {
    if (!["Student","Working Professional","Homemaker","Other"].includes(field("message"))) return reject("Choose your current role.");
    endpoint = "/enroll";
    Object.assign(fields, {city:field("city").slice(0,100), message:field("message")});
  } else {
    if (!/^\S+@[^@\s]+\.\S+$/.test(email) || email.length > 254) return reject("Enter a valid email address.");
    fields.email = email;
    if (body.kind === "enroll") {
      endpoint = "/apply/store";
      fields.course = field("course").slice(0,300);
    } else {
      fields.message = body.kind === "demo" ? "demo class" : field("message").slice(0,2000);
      if (!fields.message) return reject("Please enter your message.");
    }
  }
  try {
    const upstream = await submitOfficial("/", endpoint, fields);
    const json = await upstream.json().catch(() => null);
    if (upstream.status === 422 && json?.errors) {
      const msg = Object.values(json.errors).flat()[0];
      return reject(typeof msg === "string" ? msg : "Please check your details.",422);
    }
    if (!upstream.ok || !json || json.success === false || json.status === "error") throw new Error("Not confirmed");
    return Response.json({success:true});
  } catch {
    return reject("We couldn’t confirm your request. Please call +91 92203 91856 or email wecare@nurospark.com.",502);
  }
}