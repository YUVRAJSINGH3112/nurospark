"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Search } from "lucide-react";
import { useRef, useState } from "react";
import { officialStory, type Story } from "@/lib/reading";
import s from "./Library.module.css";

const pageSize = 8;
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function StoryIndex({ items, preview }: { items: Story[]; preview: boolean }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const list = useRef<HTMLUListElement>(null);
  const search = query.toLowerCase().trim();
  const results = items.filter(item => (!topic || topic === item.topic) &&
    [item.title, item.slug.replaceAll("-", " "), item.topic].some(text => text.toLowerCase().includes(search)));
  const topics = Array.from(new Set(items.map(item => item.topic))).sort();

  return (
    <section className={s.archive} aria-labelledby="index-title">
      <div className={s.tools}>
        <h2 id="index-title">{preview ? "Recent" : "All"} <em>stories</em></h2>
        {!preview && (
          <div className={s.filters}>
            <label>
              <Search size={17} aria-hidden="true" />
              <input aria-label="Search stories" type="search" placeholder="Search stories" value={query}
                onChange={event => { setQuery(event.target.value); setLimit(pageSize); }} />
            </label>
            <label>
              <select aria-label="Filter by topic" value={topic} onChange={event => {
                setTopic(event.target.value);
                setLimit(pageSize);
              }}>
                <option value="">All topics</option>
                {topics.map(name => <option key={name}>{name}</option>)}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </label>
          </div>
        )}
      </div>
      <ul ref={list} className={s.list}>
        {results.slice(0, limit).map(item => (
          <li key={item.slug}>
            <a href={officialStory(item)}>
              <span className={s.topic}>{preview ? (item.section === "blogs" ? "Blog" : "News") : item.topic}</span>
              <h3>{item.title}</h3>
              <time dateTime={item.date}>{dateFormat.format(new Date(item.date))}</time>
              <ArrowUpRight size={21} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {preview ? (
        <div className={s.more}>
          <Link href="/blogs" className={s.read}>All blog posts <ArrowRight size={17} /></Link>
          <Link href="/news" className={s.read}>All news <ArrowRight size={17} /></Link>
        </div>
      ) : (
        <div className={s.more}>
          <span role="status">
            {results.length ? `Showing ${Math.min(results.length, limit)} of ${results.length} ${results.length === 1 ? "story" : "stories"}`
              : "No stories match this search."}
          </span>
          {results.length > limit && (
            <button className={s.read} onClick={() => {
              setLimit(limit + pageSize);
              requestAnimationFrame(() => list.current?.querySelectorAll("a")[limit]?.focus({ preventScroll: true }));
            }}>Show more <ArrowDown size={16} /></button>
          )}
          {!results.length && (
            <button className={s.read} onClick={() => { setQuery(""); setTopic(""); }}>Clear filters</button>
          )}
        </div>
      )}
    </section>
  );
}
