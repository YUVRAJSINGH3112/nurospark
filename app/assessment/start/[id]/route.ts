import { redirect, notFound } from "next/navigation";
import { assessmentGroups } from "@/lib/assessments";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!assessmentGroups.some(group => group.topics.some(topic => String(topic.id) === id))) notFound();
  redirect(`https://www.nurospark.com/assessment/start/${id}`);
}
