"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Clock3, Search, X } from "lucide-react"
import { categories, courses, coursePath, feeLabel, type Category } from "@/lib/courses"
import styles from "./courses.module.css"

type Filter = "all" | Category
const filters = [{ slug: "all", label: "All courses" }, ...categories] as const
const filterPath = (slug: Filter) => slug === "all" ? "/courses" : `/course/${slug}`

function searchable(text: string) {
  return text.toLowerCase().replaceAll("counseling", "counselling")
    .replaceAll("behavior", "behaviour").replaceAll("organisation", "organization")
    .replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim()
}

export function CourseExplorer({ compact = false, category = "all" }: {
  compact?: boolean
  category?: Filter
}) {
  const [selection, setSelection] = useState<Filter>(category)
  const [query, setQuery] = useState("")
  const active = compact ? selection : category
  const terms = searchable(query).split(" ")
  const results = courses.filter(course => {
    if (active !== "all" && course.category !== active) return false
    if (!query) return true
    const index = searchable([course.title, course.category, course.months && `${course.months} months`,
      course.summary, ...course.topics.map(([topic]) => topic)].join(" "))
    return terms.every(term => index.includes(term))
  })
  const cards = compact ? results.slice(0, 3) : results
  const resultLabel = `${results.length} ${results.length === 1 ? "course" : "courses"}`
  const hasMore = active !== "all" && cards.length < results.length

  return <div className={styles.explorer}>
    <div className={styles.toolbar}>
      <div className={styles.filters} aria-label="Filter courses by category" role="group">
        {filters.map(({ slug, label }) => compact ?
          <button type="button" key={slug} aria-pressed={slug === active} onClick={() => setSelection(slug)}>{label}</button> :
          <Link href={filterPath(slug)} scroll={false} key={slug} aria-current={slug === active ? "page" : undefined}>{label}</Link>
        )}
      </div>
      {compact ? <Link className={styles.viewAll} href={hasMore ? filterPath(active) : "/courses"}>
        {hasMore ? `View all ${resultLabel}` : "View all courses"} <ArrowUpRight size={19} aria-hidden="true" />
      </Link> : <div className={styles.search} role="search">
        <Search size={18} aria-hidden="true" />
        <input type="search" placeholder="Search courses" aria-label="Search within the selected courses"
          value={query} onChange={e => setQuery(e.target.value)} />
        {query && <button type="button" aria-label="Clear search" onClick={e => {
          e.currentTarget.parentElement?.querySelector("input")?.focus()
          setQuery("")
        }}><X size={17} /></button>}
      </div>}
    </div>
    <span className={styles.visuallyHidden} role="status">{compact ? `Showing ${cards.length} of ${resultLabel}` : resultLabel}</span>
    {cards.length ? <div className={styles.grid} key={active}>
      {cards.map(course => <Link className={styles.card} key={course.slug} href={coursePath(course)}>
        <div className={styles.photo}>
          <Image src={`/courses/${course.photo}.jpg`} alt="" fill
            sizes="(max-width: 650px) 90vw, (max-width: 960px) 45vw, (max-width: 1600px) 29vw, 455px" />
        </div>
        <div className={styles.meta}>
          <span>{categories.find(c => c.slug === course.category)?.label}</span>
          <span><Clock3 size={14} aria-hidden="true" />{course.months ? `${course.months} months` : "Ask about dates"}</span>
        </div>
        <div className={styles.cardTitle}>
          <h3>{course.title}</h3>
          <span><ArrowUpRight size={20} aria-hidden="true" /></span>
        </div>
        {cards.length === 1 && <p className={styles.singleSummary}>{course.summary}</p>}
        {!compact && <p className={styles.cardFee}>{feeLabel(course.fee)}</p>}
      </Link>)}
    </div> : <div className={styles.noResults}>
      <h2>No courses match your search.</h2>
      <p>Try another topic or <button type="button" onClick={() => setQuery("")}>clear your search</button>.</p>
    </div>}
  </div>
}
