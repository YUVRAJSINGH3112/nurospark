import { Library } from "@/components/library/Library";

export const metadata = {
  title: "Psychology news",
  description: "Read NuroSpark reporting on neuroscience, education and mental health in India and beyond.",
};

export default function Page() {
  return <Library section="news" />;
}
