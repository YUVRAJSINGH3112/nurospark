import { Library } from "@/components/library/Library";

export const metadata = {
  title: "Psychology blog",
  description: "Perspectives on learning, wellbeing, family life and the human mind from NuroSpark.",
};

export default function Page() {
  return <Library section="blogs" />;
}
