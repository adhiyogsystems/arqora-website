"use client";

import { ArrowUpRight, BedDouble, BookOpen, CakeSlice, Dumbbell, GraduationCap, School, Scissors, ShoppingCart, Stethoscope, UtensilsCrossed, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const icons: Record<string, LucideIcon> = { Scissors, GraduationCap, School, ShoppingCart, BookOpen, Stethoscope, Dumbbell, UtensilsCrossed, BedDouble, CakeSlice };

export type StudioNiche = { slug: string; label: string; icon: string; sample: string };
type Copy = { pick: string; name: string; namePh: string; city: string; cityPh: string; open: string; note: string; yours: string; chips: string[] };

/**
 * The live studio: pick an industry, type a name and city, and open a personalised demo website.
 * Uses the built-in /demo/{niche}?n=&c= pages (details live in the link), so it costs nothing to run.
 */
export function StudioForm({ niches, copy }: { niches: StudioNiche[]; copy: Copy }) {
  const [slug, setSlug] = useState("clinic");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const niche = niches.find((n) => n.slug === slug) ?? niches[0];
  const shown = name.trim() || niche.sample;
  const q = new URLSearchParams();
  if (name.trim()) q.set("n", name.trim().slice(0, 60));
  if (city.trim()) q.set("c", city.trim().slice(0, 40));
  const href = `/demo/${niche.slug}${q.size ? `?${q}` : ""}`;

  return (
    <div className="st-studio">
      <form className="st-form" onSubmit={(e) => { e.preventDefault(); window.open(href, "_blank", "noopener"); }}>
        <fieldset className="st-field">
          <legend className="st-label">{copy.pick}</legend>
          <div className="st-niches">
            {niches.map((n) => {
              const Icon = icons[n.icon] ?? Stethoscope;
              return (
                <label key={n.slug} className="st-niche" data-on={n.slug === slug}>
                  <input type="radio" name="niche" value={n.slug} checked={n.slug === slug} onChange={() => setSlug(n.slug)} />
                  <Icon size={16} aria-hidden="true" />
                  <span>{n.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="st-row">
          <label className="st-field">
            <span className="st-label">{copy.name}</span>
            <input className="st-input" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder={copy.namePh} autoComplete="organization" />
          </label>
          <label className="st-field">
            <span className="st-label">{copy.city}</span>
            <input className="st-input" value={city} maxLength={40} onChange={(e) => setCity(e.target.value)} placeholder={copy.cityPh} autoComplete="address-level2" />
          </label>
        </div>
        <button type="submit" className="st-open">
          {copy.open}
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        <p className="st-note">{copy.note}</p>
      </form>

      <div className="st-portal" aria-live="polite">
        <div className="st-arch" aria-hidden="true" />
        <div className="st-phone">
          <div className="st-bar"><i /><span>{shown}</span></div>
          <div className="st-screen">
            {niches.map((n) => (
              <Image key={n.slug} src={`/showcase/phone-${n.slug}.jpg`} alt="" fill sizes="16rem" className="st-shot" data-on={n.slug === slug} />
            ))}
          </div>
        </div>
        <p className="st-yours"><span>{copy.yours}</span> {shown}{city.trim() ? `, ${city.trim()}` : ""}</p>
        <ul className="st-chips" aria-hidden="true">
          {copy.chips.map((c, i) => <li key={c} style={{ "--i": i } as React.CSSProperties}>{c}</li>)}
        </ul>
      </div>
    </div>
  );
}
