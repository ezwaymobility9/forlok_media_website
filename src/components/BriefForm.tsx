"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/site";

type Role = "business" | "creator";

const CITIES = ["Vijayawada", "Guntur", "Hyderabad", "Visakhapatnam", "Tirupati", "Narasaraopet", "Another city"];
const NICHES = ["Food", "Fashion", "Beauty", "Fitness", "Education", "Technology", "Lifestyle", "Something else"];
const BUDGETS = ["₹999 trial", "₹2,999", "₹5,999", "₹14,999 or more", "Not sure yet"];

function Chips({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset className="chips">
      <legend>{legend}</legend>
      <div>
        {options.map((o) => (
          <label key={o}>
            <input type="radio" name={name} value={o} required />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function BriefForm({ initialRole = "business" }: { initialRole?: Role }) {
  const [role, setRole] = useState<Role>(initialRole);
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState<"" | "yes" | "failed">("");
  const business = role === "business";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const lines = [
      business ? "Campaign brief for ForLokMedia" : "Creator registration for ForLokMedia",
      "",
      `Name: ${get("name")}`,
      `${business ? "Business" : "Instagram or channel"}: ${get("account")}`,
      `City: ${get("city")}`,
      `${business ? "Category" : "Niche"}: ${get("niche")}`,
      ...(business ? [`Budget: ${get("budget")}`] : []),
      ...(get("message") ? ["", get("message")] : []),
    ];
    const text = lines.join("\n");
    setBrief(text);
    setCopied("");
    if (WHATSAPP_NUMBER) {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(lines[0])}&body=${encodeURIComponent(text)}`;
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  }

  const app = WHATSAPP_NUMBER ? "WhatsApp" : "your email app";

  return (
    <section className="section start" id="start">
      <div className="wrap start-grid">
        <div className="intro">
          <h2>{business ? "Tell us what you want to promote" : "Join as a creator"}</h2>
          <p>
            {business
              ? "Share your city, category and budget. We reply with suitable local creators and the next steps."
              : "Share your profile, city and niche. We reply with how verification works and what to send."}
          </p>
          <p>
            Prefer to write directly? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <form className="form" onSubmit={submit}>
          <div className="segmented" role="group" aria-label="I am a">
            <button type="button" aria-pressed={business} onClick={() => { setRole("business"); setBrief(""); }}>
              I run a business
            </button>
            <button type="button" aria-pressed={!business} onClick={() => { setRole("creator"); setBrief(""); }}>
              I&apos;m a creator
            </button>
          </div>
          <div className="fields">
            <label htmlFor="brief-name">
              Your name
              <input id="brief-name" name="name" autoComplete="name" required />
            </label>
            <label htmlFor="brief-account">
              {business ? "Business name" : "Instagram handle or channel link"}
              <input id="brief-account" name="account" required />
            </label>
          </div>
          <Chips legend="City" name="city" options={CITIES} />
          <Chips legend={business ? "Category" : "Niche"} name="niche" options={NICHES} />
          {business && <Chips legend="Budget" name="budget" options={BUDGETS} />}
          <label htmlFor="brief-message">
            Anything else (optional)
            <textarea id="brief-message" name="message" rows={3} />
          </label>
          <button type="submit" className="button">
            {WHATSAPP_NUMBER ? "Continue in WhatsApp" : "Continue in email"}
          </button>
          <p className="fine">
            This opens {app} with your details filled in. You press send there, and this site keeps no copy.
          </p>
          {brief && (
            <div className="form-result" role="status">
              <p>
                Your message is ready in {app}. If nothing opened, copy it and send it to{" "}
                {WHATSAPP_NUMBER ? `+${WHATSAPP_NUMBER}` : CONTACT_EMAIL}.
              </p>
              <pre>{brief}</pre>
              <button type="button" className="button button-small" onClick={copy}>
                {copied === "yes" ? "Copied" : "Copy message"}
              </button>
              {copied === "failed" && <p>Copying was blocked. Select the text above instead.</p>}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
