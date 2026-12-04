"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { DEFAULT_COUNTRY, findCountry, searchCountries } from "@/lib/countries";
import { salesforgeTracking } from "@/lib/salesforge/tracking";
import { checkField, checkLead, FIELDS, TOPICS, type Errors, type Field, type Lead } from "@/lib/lead";

const EMPTY: Lead = { name: "", email: "", country: DEFAULT_COUNTRY, phone: "", company: "", website: "", topic: "", message: "" };

function CountryPicker({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = searchCountries(query);
  const current = findCountry(value)!;
  const close = () => { setOpen(false); setQuery(""); setActive(0); };
  const backToButton = () => document.getElementById("country")?.focus();
  const pick = (iso: string) => { onChange(iso); close(); backToButton(); };

  function onKey(e: KeyboardEvent) {
    if (e.key === "Escape") { e.preventDefault(); close(); backToButton(); }
    else if (e.key === "Enter") { e.preventDefault(); if (list[active]) pick(list[active].iso); }
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.max(0, Math.min(list.length - 1, active + (e.key === "ArrowDown" ? 1 : -1)));
      setActive(next);
      document.getElementById(`country-${list[next]?.iso}`)?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    // Focus leaving the whole picker closes it, which covers outside clicks and tabbing away.
    <div className="shrink-0" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <button type="button" id="country" className="field-input flex items-center gap-2" aria-haspopup="listbox" aria-expanded={open}
        aria-label={`Country code: ${current.name} ${current.dial}`} onClick={() => (open ? close() : setOpen(true))}>
        <span aria-hidden>{current.flag}</span><span className="max-sm:hidden">{current.name}</span><span>{current.dial}</span>
      </button>
      {open && (
        <div className="country-pop">
          <input autoFocus className="field-input" placeholder="Search country or code" aria-label="Search country or code" role="combobox" aria-expanded="true" aria-controls="country-list"
            aria-activedescendant={list[active] ? `country-${list[active].iso}` : undefined} value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} onKeyDown={onKey} />
          <ul id="country-list" role="listbox" aria-label="Countries">
            {list.map((c, i) => (
              <li key={c.iso} id={`country-${c.iso}`} role="option" aria-selected={c.iso === value} data-active={i === active || undefined}
                onMouseDown={(e) => e.preventDefault()} onClick={() => pick(c.iso)}>{c.flag} {c.name} {c.dial}</li>
            ))}
            {!list.length && <li>No country found.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}

export function ContactForm() {
  const [lead, setLead] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  function change(field: Field, value: string) {
    const next = { ...lead, [field]: field === "phone" ? value.replace(/\D/g, "") : value };
    setLead(next);
    setStatus("");
    const check = (f: Field) => setErrors((all) => ({ ...all, [f]: next[f].trim() || touched[f] ? checkField(f, next) : undefined }));
    check(field);
    if (field === "country") check("phone");
  }

  function blur(field: Field) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((all) => ({ ...all, [field]: checkField(field, lead) }));
  }

  function show(found: Errors) {
    setErrors(found);
    setTouched(Object.fromEntries(FIELDS.map((f) => [f, true])));
    const first = FIELDS.find((f) => found[f]);
    if (first) document.getElementById(first)?.focus();
    return Boolean(first);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (show(checkLead(lead))) return;
    setBusy(true);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, tracking: salesforgeTracking() }) });
      const result = await response.json();
      if (response.ok) { setStatus("Thank you. Your message has been sent, and we will get back to you soon."); setLead(EMPTY); setTouched({}); }
      else show(result.errors ?? {});
    } catch {
      setStatus("The form could not be checked. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const props = (field: Field) => ({
    id: field, name: field, value: lead[field], className: "field-input", "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: (e: { target: { value: string } }) => change(field, e.target.value), onBlur: () => blur(field),
  });
  const error = (field: Field) => errors[field] && <p id={`${field}-error`} className="field-error">{errors[field]}</p>;

  return (
    <form noValidate onSubmit={submit} className="card mx-auto my-8 grid max-w-2xl gap-4" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="text-2xl font-extrabold">Send Us A Message</h2>
      <div><label htmlFor="name">Name</label><input {...props("name")} autoComplete="name" maxLength={60} />{error("name")}</div>
      <div><label htmlFor="email">Email</label><input {...props("email")} type="email" autoComplete="email" />{error("email")}</div>
      <div>
        <label htmlFor="phone">Phone</label>
        <div className="relative flex gap-2">
          <CountryPicker value={lead.country} onChange={(iso) => change("country", iso)} />
          <input {...props("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={15} />
        </div>
        {error("phone")}
      </div>
      <div><label htmlFor="company">Company (Optional)</label><input {...props("company")} autoComplete="organization" />{error("company")}</div>
      <div><label htmlFor="website">Website (Optional)</label><input {...props("website")} inputMode="url" autoComplete="url" />{error("website")}</div>
      <div>
        <label htmlFor="topic">Topic</label>
        <select {...props("topic")}><option value="">Choose A Topic</option>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
        {error("topic")}
      </div>
      <div><label htmlFor="message">Message</label><textarea {...props("message")} rows={5} />{error("message")}</div>
      <button type="submit" className="btn" disabled={busy}>{busy ? "Sending" : "Send Message"}</button>
      <p role="status" className="text-sm text-muted">{status}</p>
    </form>
  );
}
