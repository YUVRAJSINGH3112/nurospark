import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { categories, type Category } from "@/lib/courses"
import { LeadButton } from "./LeadButton"
import { CourseExplorer } from "./CourseExplorer"
import styles from "./courses.module.css"

export function CourseCatalogue({ category }: { category?: Category }) {
  const item = categories.find(entry => entry.slug === category)
  return <main className={styles.page}>
    <div className={styles.container}>
      <div className={styles.intro}>
        <div>
          <p className="kicker">Psychology &amp; counselling</p>
          <h1>{item ? item.title.replace(/ courses$/, "") : "Explore our"} <em>courses</em></h1>
        </div>
        <Link className={styles.textLink} href="/nurospark-eligibility-test">
          Take the eligibility test <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <h2 className={styles.visuallyHidden}>Course catalogue</h2>
      <CourseExplorer category={category} />
      <div className={styles.help}>
        <h2>Which course fits <em>your goals?</em></h2>
        <LeadButton kind="enroll" className="ns-button filled">Talk to admissions <ArrowUpRight size={19} aria-hidden="true" /></LeadButton>
      </div>
    </div>
  </main>
}
