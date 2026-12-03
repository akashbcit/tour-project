"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Menu, X, Instagram, Facebook, MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/lib/content";

const nav = [
  ["Packages", "/packages"], ["Destinations", "/destinations"], ["Itinerary", "/itinerary"],
  ["Our Fleet", "/fleet"], ["Concierge", "/concierge"], ["About", "/about"]
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-ink/85 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-6">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange font-display text-lg font-black text-white">S.</span>
          <span className="leading-tight"><span className="block font-display text-sm font-extrabold tracking-[.16em] text-white">SATYAM</span><span className="text-[10px] uppercase tracking-[.17em] text-slate-400">Tours & Travels</span></span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map(([label, href]) => <Link key={href} href={href} className="text-[13px] font-semibold text-slate-300 transition hover:text-orange">{label}</Link>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="btn-primary !px-5 !py-3">Plan your trip <ArrowUpRight size={16}/></Link>
        </div>
        <button aria-label="Toggle navigation" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white lg:hidden">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav className="mx-auto mt-2 grid max-w-7xl gap-1 rounded-2xl border border-white/10 bg-navy p-3 shadow-2xl lg:hidden">
        {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/5">{label}</Link>)}
        <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2">Plan your trip <ArrowUpRight size={16}/></Link>
      </nav>}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06111c]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-orange font-display text-lg font-black">S.</span><span className="font-display font-extrabold tracking-[.14em]">SATYAM</span></Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">Journeys that stay with you. Thoughtful travel planning for Kashmir, Katra and the Himalayan region.</p>
          <div className="mt-6 flex gap-3"><a className="social" href={site.instagram} aria-label="Instagram"><Instagram size={17}/></a><a className="social" href={site.facebook} aria-label="Facebook"><Facebook size={17}/></a><a className="social" href={`https://wa.me/${site.whatsapp}`} aria-label="WhatsApp"><MessageCircle size={17}/></a></div>
        </div>
        <div><h4 className="eyebrow">Explore</h4><div className="mt-5 grid gap-3 text-sm text-slate-400">{[["Packages","/packages"],["Destinations","/destinations"],["Kashmir Yatra","/kashmir-yatra"],["7-day itinerary","/itinerary"],["Our fleet","/fleet"]].map(([n,h])=><Link key={h} className="hover:text-orange" href={h}>{n}</Link>)}</div></div>
        <div><h4 className="eyebrow">Travel themes</h4><div className="mt-5 grid gap-3 text-sm text-slate-400">{["Kashmir tour packages","Gulmarg holidays","Pahalgam sightseeing","Srinagar travel","Katra pilgrimage assistance","Jammu & Kashmir trips"].map(x=><span key={x}>{x}</span>)}</div></div>
        <div><h4 className="eyebrow">Get in touch</h4><div className="mt-5 grid gap-4 text-sm text-slate-400"><span className="flex gap-3"><MapPin size={17} className="text-orange"/>{site.location}</span><a className="flex gap-3 hover:text-white" href={`tel:${site.phone}`}><Phone size={17} className="text-orange"/>{site.phone}</a><a className="flex gap-3 hover:text-white" href={`mailto:${site.email}`}><Mail size={17} className="text-orange"/>{site.email}</a></div><Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange">Send an enquiry <ArrowUpRight size={15}/></Link></div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} {site.name}. All rights reserved. <span className="mx-2">·</span> Travel thoughtfully. <span className="mx-2">·</span> Created by <a href="https://blackcapit.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange hover:underline">Black Cap IT</a></div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#20C879] text-white shadow-xl shadow-green-950/40 transition hover:scale-110"><MessageCircle size={25}/></a>;
}

export function Shell({ children }: { children: React.ReactNode }) {
  return <><Header/>{children}<Footer/><WhatsAppFloat/></>;
}
