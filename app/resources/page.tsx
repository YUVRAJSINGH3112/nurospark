import { Library } from "@/components/library/Library";

export const metadata = {
  title: "Psychology resources",
  description: "Explore articles, news, free e-books and mental health assessments from NuroSpark.",
};

export default function Page() {
  return <Library section="resources" />;
}
