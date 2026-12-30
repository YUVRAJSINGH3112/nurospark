"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Search } from "lucide-react";
import { counsellors } from "@/lib/counsellors";
import { Portrait } from "./Overview";
import s from "./services.module.css";

const languages = [...new Set(counsellors.flatMap(c => c.languages))].sort();

export function Directory() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/);
  const results = counsellors.filter(c => {
    const text = [c.name, c.role, c.focus, c.approach, ...c.languages].join(" ").toLowerCase();
    return (!language || c.languages.includes(language)) && terms.every(term => text.includes(term));
  });

  return (
    <section className={s.directory} id="counsellor-list">
      <h2 className={s.heading}>Find a <em>counsellor.</em></h2>
      <div className={s.filters}>
        <label>
          <Search size={19} aria-hidden="true" />
          <input aria-label="Search counsellors by name or topic" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or topic" />
        </label>
        <label>
          <select aria-label="Filter by language" value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="">All languages</option>
            {languages.map(language => <option key={language}>{language}</option>)}
          </select>
          <ChevronDown size={18} aria-hidden="true" />
        </label>
      </div>
      <div className={s.count}>
        <span role="status">{results.length} {results.length === 1 ? "counsellor" : "counsellors"}</span>
        {(query || language) && (
          <button type="button" onClick={() => { setQuery(""); setLanguage(""); }}>Clear filters</button>
        )}
      </div>
      {results.length === 0 && <p className={s.copy}>Try a different topic or choose all languages.</p>}
      <ul className={s.profiles}>
        {results.map(person => (
          <li key={person.id}>
            <Link href={`/counsellor/${person.slug}`} prefetch={false}>
              <Portrait person={person} />
              <div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </div>
              <div>
                <p className={s.focus}>{person.focus}</p>
                <p>{person.languages.join(", ")}</p>
              </div>
              <span className={s.visit}>View profile <ArrowUpRight size={18} aria-hidden="true" /></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
