import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { packages } from "@/lib/content";
import { PageHero, CTASection } from "@/components/sections";
import { PageMotion, Reveal } from "@/components/motion";
export default function ItineraryPage() {
 const p=packages[0];
 return <PageMotion><PageHero effect="birds" kicker="A considered seven-day route" title={<>A week in the<br/><span className="text-orange">mountain rhythm.</span></>} description="A sample 6 Nights / 7 Days framework for a Kashmir and Katra circuit. The final route should always be confirmed around travel dates, road conditions and your preferences." image={p.image}/><section className="bg-cream py-20 text-ink"><div className="mx-auto max-w-4xl px-5 md:px-8"><div className="mb-10"><p className="text-xs font-extrabold uppercase tracking-widest text-orange">6 nights · 7 days</p><h2 className="mt-3 font-display text-3xl font-extrabold">Your route at a glance</h2></div><div className="space-y-4">{p.itinerary.map(([day,title,desc],i)=><Reveal key={day} delay={i*.04} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-[100px_1fr]"><div className="font-display text-xl font-extrabold text-orange">{day}</div><div><h3 className="font-extrabold">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{desc}</p></div></Reveal>)}</div><p className="mt-8 text-xs leading-6 text-slate-400">{p.note}</p><Link href="/contact" className="btn-primary mt-8">Customise this itinerary <ArrowUpRight size={17}/></Link></div></section><CTASection/></PageMotion>;
}
