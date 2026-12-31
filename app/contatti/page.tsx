"use client";

import { useState } from "react";
import Link from "next/link";
import { EMAIL } from "../../lib/data";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function ContactPage() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!key) {
      setMsg("Modulo non ancora attivo: scrivici a " + EMAIL);
      return;
    }

    setBusy(true);
    const data = new FormData(form);
    data.append("access_key", key);
    data.append("subject", "Richiesta dal sito TecnoTwoStudio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await response.json();
      if (!result.success) throw new Error("Invio non riuscito");

      form.reset();
      setMsg("Richiesta inviata. Grazie per averci contattato.");
      window.gtag?.("event", "contact_form_success", { event_category: "conversion" });
    } catch {
      setMsg("Invio non riuscito. Riprova oppure scrivici a " + EMAIL);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="wrap max-w-2xl">
      <h1>Parliamone</h1>
      <p className="my-6">
        Leggiamo la richiesta, ci sentiamo per chiarire i dettagli e ti mandiamo una proposta.
        Puoi anche scrivere a <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <form onSubmit={send} className="grid gap-4" aria-label="Modulo di contatto" aria-busy={busy}>
        <label>Nome<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Azienda<input name="azienda" autoComplete="organization" /></label>
        <label>
          Servizio
          <select name="servizio">
            <option>Web Design</option>
            <option>Video Editing</option>
            <option>Entrambi</option>
          </select>
        </label>
        <label>Budget indicativo<input name="budget" inputMode="text" /></label>
        <label>Descrizione del progetto<textarea name="message" rows={5} required /></label>

        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" />

        <label className="flex gap-3 items-start">
          <input type="checkbox" name="privacy_consent" required className="!w-5 mt-1" />
          <span>Ho letto l’<Link className="underline" href="/privacy/">informativa privacy</Link>.</span>
        </label>

        <button type="submit" className="btn" disabled={busy}>
          {busy ? "Invio in corso…" : "Invia richiesta"}
        </button>
        <p role="status" aria-live="polite" aria-atomic="true">{msg}</p>
      </form>
    </section>
  );
}
