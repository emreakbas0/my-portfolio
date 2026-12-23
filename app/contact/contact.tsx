"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { email, profiles } from "../portfolio";
import { usePortfolio } from "../shell";
import { Signal } from "../signal";
import styles from "./contact.module.css";

const links = Object.entries(profiles).filter(([, url]) => url.startsWith("https://"));

function CopyButton({ text, label }: { text: string; label: string }) {
  const { tr } = usePortfolio();
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  return (
    <button type="button" className={styles.secondary} onClick={copy} aria-live="polite">
      {status === "idle" && label}
      {status === "ok" && (tr ? "Kopyalandı ✓" : "Copied ✓")}
      {status === "error" && (tr ? "Metni seçip kopyalayabilirsin." : "Select the text to copy it manually.")}
    </button>
  );
}

export default function Contact() {
  const { t, tr } = usePortfolio();
  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const body = [message.trim(), "", name.trim(), reply.trim()].join("\r\n");
  const subject = (tr ? "Portföy üzerinden mesaj – " : "Portfolio message – ") + name.trim();
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setPreview(true);
  }

  return (
    <main className="inside">
      <Link className="back" href="/">←　{t.home}</Link>
      <h1>{t.contact}<span>.</span></h1>
      <div className={styles.layout}>
        <div className={styles.details}>
          <section className={`box ${styles.address}`}>
            <Signal />
            <h2 className="tag">{tr ? "E-posta" : "Email"}</h2>
            <a href={`mailto:${email}`}>{email}</a>
            <CopyButton text={email} label={tr ? "Adresi kopyala" : "Copy address"} />
          </section>
          {links.length > 0 && (
            <div className={`box ${styles.links}`}>
              {links.map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                  {label}<span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {preview ? (
          <section className={`box ${styles.form}`} aria-live="polite">
            <h2>{tr ? "Mesaj önizlemesi" : "Message preview"}</h2>
            <div className={styles.draft}>{body}</div>
            <p>{tr ? "Mesajın henüz gönderilmedi. Göndermek için e-posta uygulamanı aç." :
              "Your message hasn’t been sent. Open your email app to send it."}</p>
            <div className={styles.actions}>
              <a className="primary" href={mailto}>{tr ? "E-postada aç" : "Open email app"} ↗</a>
              <button onClick={() => setPreview(false)}>{tr ? "Düzenle" : "Edit"}</button>
              <CopyButton text={body} label={tr ? "Mesajı kopyala" : "Copy message"} />
            </div>
          </section>
        ) : (
          <form className={`box ${styles.form}`} onSubmit={prepare}>
            <h2>{tr ? "Mesaj yaz" : "Write a message"}</h2>
            <label>{tr ? "Adın" : "Your name"}
              <input autoComplete="name" required maxLength={80} value={name}
                onChange={event => setName(event.target.value)} />
            </label>
            <label>{tr ? "E-posta adresin" : "Your email"}
              <input type="email" autoComplete="email" required maxLength={254} value={reply}
                onChange={event => setReply(event.target.value)} />
            </label>
            <label>{tr ? "Mesajın" : "Message"}
              <textarea required maxLength={1000} value={message} rows={4}
                onChange={event => setMessage(event.target.value)} />
            </label>
            {invalid && <p role="alert">{tr ? "Adını ve mesajını gir." : "Enter your name and message."}</p>}
            <p>{tr ? "Önizlemeden sonra mesajını kendi e-posta uygulamandan gönderebilirsin." :
              "Preview your message, then send it from your email app."}</p>
            <div className={styles.actions}>
              <button type="submit" className="primary">{tr ? "Mesajı önizle" : "Preview message"} →</button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
