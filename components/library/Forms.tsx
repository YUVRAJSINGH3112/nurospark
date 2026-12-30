"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Download, X } from "lucide-react";
import type { Book } from "@/lib/reading";
import s from "./Library.module.css";

type RequestState = {
  busy?: boolean;
  error?: string;
  file?: string;
  subscribed?: boolean;
  pending?: boolean;
};

function useRequest(book?: Book) {
  const [state, setState] = useState<RequestState>({});
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.busy) return;
    setState({ busy: true });
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/library", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, action: book ? "book" : "subscribe", id: book?.id }),
      });
      const data: RequestState = await response.json();
      if (!response.ok && !data.error) throw new Error();
      setState(data);
    } catch {
      setState({ error: "We couldn’t confirm your request. Please check your connection and try again." });
    }
  }
  return { state, submit };
}

function Privacy() {
  return <a href="https://www.nurospark.com/privacy-and-policy" target="_blank" rel="noopener noreferrer">Privacy policy</a>;
}

export function BookAccess({ book }: { book: Book }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { state, submit } = useRequest(book);
  return (
    <>
      <button className={s.read} type="button" aria-haspopup="dialog" aria-label={`Get the PDF of ${book.title}`}
        onClick={() => dialog.current?.showModal()}>
        Get free PDF <Download size={16} />
      </button>
      <dialog className="lead-dialog" ref={dialog} data-lenis-prevent aria-label={book.title}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="lead-wrap">
          <button type="button" className="close-dialog" aria-label="Close" onClick={() => dialog.current?.close()}>
            <X size={19} />
          </button>
          <span className="kicker">Free e-book</span>
          <h2>{book.title}</h2>
          {state.file ? (
            <div role="status">
              <p>Your PDF is ready. It will open in a new tab where you can read or save it.</p>
              <a className="ns-button filled" target="_blank" href={state.file} rel="noopener noreferrer">
                Open PDF <ArrowUpRight size={18} />
              </a>
            </div>
          ) : (
            <form className="lead-form" onSubmit={submit}>
              <label>Full name<input name="name" required maxLength={120} autoComplete="name" /></label>
              <label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
              <label>Phone number<input name="phone" type="tel" required maxLength={22} autoComplete="tel" /></label>
              <small>Submitting this form shares your details with NuroSpark to request this book. <Privacy /></small>
              {state.error && <span role="alert" className="form-error">{state.error}</span>}
              <button className="ns-button filled" disabled={state.busy}>
                {state.busy ? "Sending…" : "Get free PDF"} <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}

export function Newsletter() {
  const { state, submit } = useRequest();
  return (
    <section className={s.newsletter} id="newsletter">
      <div>
        <span className={s.label}>The NuroSpark newsletter</span>
        <h2>Psychology in <em>your inbox</em></h2>
        <p>Get a weekly selection of articles and news from NuroSpark.</p>
      </div>
      {state.subscribed || state.pending ? (
        <div role="status" className="form-success">
          <CheckCircle2 size={20} />
          {state.subscribed ? "You’re on the list. Thanks for subscribing!" : "Request sent. Check your inbox for confirmation."}
        </div>
      ) : (
        <form onSubmit={submit}>
          <div className={s.email}>
            <input aria-label="Email address" type="email" name="email" maxLength={254} autoComplete="email"
              required placeholder="Your email address" />
            <button className="ns-button filled" disabled={state.busy}>
              {state.busy ? "Sending…" : "Subscribe"} <ArrowRight size={16} />
            </button>
          </div>
          {state.error && <span className="form-error" role="alert">{state.error}</span>}
          <small>Unsubscribe at any time. <Privacy /></small>
        </form>
      )}
    </section>
  );
}
