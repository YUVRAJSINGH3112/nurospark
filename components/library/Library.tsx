import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BookOpen, ChevronRight } from "lucide-react";
import { books, officialStory, stories, type Book, type Section } from "@/lib/reading";
import { BookAccess, Newsletter } from "./Forms";
import { StoryIndex } from "./StoryIndex";
import s from "./Library.module.css";

const headings = {
  resources: ["The reading", "room"],
  blogs: ["Psychology", "blog"],
  news: ["Psychology", "news"],
  "e-books": ["Free", "e-books"],
};

const features = {
  resources: {
    slug: "how-music-shapes-memory-and-brain-development",
    photo: "vinyl",
    alt: "A record player’s needle following the grooves of a vinyl record",
    summary: "A song from your teens comes on and suddenly you’re back in your old room. Why do some sounds carry a whole chapter of our lives?",
  },
  blogs: {
    slug: "blogwhy-do-we-overthink-at-night",
    photo: "moon",
    alt: "The moon setting over a mountain ridge in the Canadian Rockies",
    summary: "The day is over, but your mind is still replaying a conversation from lunch. What makes a thought feel so much louder after dark?",
  },
  news: {
    slug: "the-solar-battery:-why-your-brain-is-powered-by-daylight",
    photo: "daylight",
    alt: "Early sunlight filtering through a stand of tall trees",
    summary: "An afternoon at the desk and a walk outside can feel worlds apart. Researchers are examining the connection between light exposure and alertness.",
  },
};

function Featured({ section }: { section: Exclude<Section, "e-books"> }) {
  const feature = features[section];
  const story = stories.find(({ slug }) => slug === feature.slug)!;
  return (
    <a className={s.feature} href={officialStory(story)}>
      <div className={s.featurePhoto}>
        <Image preload src={`/reading/${feature.photo}.webp`} width={1400} height={1050}
          alt={feature.alt} sizes="(max-width: 760px) 90vw, (max-width: 1650px) 44vw, 700px" />
      </div>
      <div className={s.featureBody}>
        <span className={s.label}>Featured {story.section === "news" ? "story" : "article"}</span>
        <h2>{story.title}</h2>
        <p>{feature.summary}</p>
        <span className={s.read}>Read {story.section === "news" ? "story" : "article"} <ArrowUpRight size={18} /></span>
      </div>
    </a>
  );
}

const covers = ["#5031a7", "#176b65", "#943e61", "#284b80", "#984621", "#33654b", "#784698"];

function Cover({ book, index }: { book: Book; index: number }) {
  return (
    <div aria-hidden="true" className={s.cover} style={{ backgroundColor: covers[index] }}>
      <span>0{index + 1}</span>
      <strong>{book.topic}</strong>
      <svg viewBox="0 0 150 145" fill="none" stroke="currentColor" strokeWidth=".85">
        {Array.from({ length: 21 }, (_, i) => (
          <ellipse key={i} cx={77 + index} cy="75" rx={22 + i * 0.95} ry={61 - index * 1.5}
            transform={`rotate(${i * (index + 4)} 75 75)`} />
        ))}
      </svg>
    </div>
  );
}

function Bookshelf({ preview = false }: { preview?: boolean }) {
  return (
    <section aria-label="Free e-book collection" className={s.shelf}>
      {preview ? (
        <div className={s.shelfTitle}>
          <h2>Free <em>e-books</em></h2>
          <Link className={s.read} href="/e-books">All e-books <ArrowRight size={18} /></Link>
        </div>
      ) : (
        <p className={s.intro}>Choose a book and enter your details to open the free PDF.</p>
      )}
      <div className={s.books}>
        {books.slice(0, preview ? 2 : undefined).map((book, index) => (
          <article key={book.id} className={s.book} id={book.id}>
            <Cover book={book} index={index} />
            <div>
              <h3>{book.title}</h3>
              <p>{book.summary}</p>
              <BookAccess book={book} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Library({ section }: { section: Section }) {
  const [name, accent] = headings[section];
  const items = section === "resources" ? stories.slice(0, 5)
    : stories.filter((story) => story.section === section);
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <div className={s.header}>
          <h1>{name} <em>{accent}</em></h1>
          <nav aria-label="Resource sections" className={s.tabs}>
            {([["resources", "Overview"], ["blogs", "Blog"], ["news", "News"], ["e-books", "E-books"]]).map(([key, title]) => (
              <Link key={key} href={`/${key}`} aria-current={section === key ? "page" : undefined}>{title}</Link>
            ))}
          </nav>
        </div>
        {section !== "e-books" && (
          <>
            <Featured section={section} />
            <StoryIndex items={items} preview={section === "resources"} />
          </>
        )}
        {(section === "e-books" || section === "resources") && <Bookshelf preview={section === "resources"} />}
        {section === "resources" && (
          <Link href="/assessment" className={s.assessments}>
            <BookOpen size={24} aria-hidden="true" />
            <span>Explore mental health assessments</span>
            <ChevronRight size={22} aria-hidden="true" />
          </Link>
        )}
        {section !== "e-books" && <Newsletter />}
      </div>
    </main>
  );
}
