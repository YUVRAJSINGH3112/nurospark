import { notFound } from "next/navigation"
import { CourseCatalogue } from "@/components/CourseCatalogue"
import { categories } from "@/lib/courses"

type Props = { params: Promise<{ category: string }> }

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ category: slug }))
}

async function getCategory(params: Props["params"]) {
  const { category } = await params
  return categories.find(entry => entry.slug === category) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const category = await getCategory(params)
  return {
    title: `${category.title} in psychology`,
    description: `Browse NuroSpark’s ${category.title.toLowerCase()} in psychology and counselling. See admission requirements, course fees and learning topics.`,
  }
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategory(params)
  return <CourseCatalogue category={category.slug} />
}
