import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, ChevronDown, ChevronRight, Clock3, Globe2, MonitorPlay, Play } from "lucide-react"
import { LeadButton } from "@/components/LeadButton"
import { PrintCourse } from "@/components/PrintCourse"
import { categories, courses, coursePath, feeLabel } from "@/lib/courses"
import styles from "@/components/courses.module.css"

type Props = { params: Promise<{ category: string, slug: string }> }

export function generateStaticParams() {
  return courses.map(({ category, slug }) => ({ category, slug }))
}

async function getCourse(params: Props["params"]) {
  const { category, slug } = await params
  return courses.find(c => c.category === category && c.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const course = await getCourse(params)
  return { title: course.title, description: course.summary }
}

export default async function CoursePage({ params }: Props) {
  const course = await getCourse(params)
  const category = categories.find(entry => entry.slug === course.category)!
  const master = course.category === "masters-course"
  const eligibility = course.eligibility
  const mode = master ? "Live online classes" : "Online with practical training"
  const duration = course.months ? `${course.months} months` : "Confirm duration with admissions"
  const related = courses.filter(entry => entry.category === course.category && entry !== course)
  return <main className={styles.page}>
    <article className={styles.container}>
      <nav aria-label="Breadcrumb" className={styles.crumb}>
        <Link href="/courses">Courses</Link><ChevronRight size={15} aria-hidden="true" />
        <Link href={`/course/${category.slug}`}>{category.title}</Link>
      </nav>
      <div className={styles.detail}>
        <div>
          <p className="kicker">NuroSpark · {category.label}</p>
          <h1>{course.title}</h1>
          <p className={styles.summary}>{course.summary}</p>
          <ul className={styles.info}>
            <li><Clock3 size={17} aria-hidden="true" />{duration}</li>
            <li><MonitorPlay size={17} aria-hidden="true" />{mode}</li>
            <li><Globe2 size={17} aria-hidden="true" />English and Hindi</li>
          </ul>
          <div className={styles.actions}>
            <LeadButton kind="enroll" course={course.applicationTitle || course.title} className="ns-button filled">
              Apply now <ArrowUpRight size={19} aria-hidden="true" />
            </LeadButton>
            <LeadButton kind="demo" className={styles.outline}>
              <Play size={15} fill="currentColor" aria-hidden="true" /> Free demo
            </LeadButton>
          </div>
        </div>
        <div className={styles.cover}>
          <Image src={`/courses/${course.photo}.jpg`} alt="" fill preload
            sizes="(max-width: 850px) 88vw, (max-width: 1630px) 39vw, 625px" />
        </div>
      </div>
      <div className={styles.curriculum}>
        <div>
          <h2>What you’ll <em>learn</em></h2>
          <div className={styles.topics}>
            {course.topics.map(([title, description], index) => <details key={title} open={index === 0}>
              <summary>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {title}
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <p>{description}</p>
            </details>)}
          </div>
          <PrintCourse />
        </div>
        <aside className={styles.facts} aria-label="Admission details">
          <p className="kicker">Course fee</p>
          <p className={styles.price}>{feeLabel(course.fee)}</p>
          <p>{master && "Includes registration. "}Ask admissions about instalment plans and the next start date.</p>
          <h3>Who can apply?</h3>
          <p>{eligibility}</p>
          <h3>What’s included?</h3>
          <p>Access on mobile and desktop, downloadable study materials and a certificate on successful completion.</p>
          <div className={styles.payment}>
            <a className={styles.textLink} href={`https://www.nurospark.com${coursePath(course)}`} target="_blank" rel="noopener noreferrer">
              Pay an instalment <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <p>Select “Pay Now” on NuroSpark’s course page to complete your payment.</p>
          </div>
        </aside>
      </div>
      <div className={styles.related}>
        <h2>Explore more <em>courses</em></h2>
        <div>
          {(related.length ? related : courses).slice(0, 2).map(entry => <Link key={entry.slug} href={coursePath(entry)}>
            {entry.title} <ArrowUpRight size={20} aria-hidden="true" />
          </Link>)}
          <Link href="/courses">All courses <ArrowUpRight size={20} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  </main>
}
