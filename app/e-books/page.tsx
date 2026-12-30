import { Library } from "@/components/library/Library";

export const metadata = {
  title: "Free psychology e-books",
  description: "Browse free psychology books and guides for students, parents and curious readers.",
};

export default function Page() {
  return <Library section="e-books" />;
}
