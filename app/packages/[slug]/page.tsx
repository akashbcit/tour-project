import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Clock3, MapPin } from "lucide-react";
import { packages } from "@/lib/content";
import { PageHero, CTASection } from "@/components/sections";
import { PageMotion, Reveal } from "@/components/motion";

export function generateStaticParams() { return packages.map(p => ({ slug: p.slug })); }
export default function PackageDetail({ params }: { params: { slug: string } }) {
  const item = packages.find(p => p.slug === params.slug);
  if (!item) notFound();
  return <PageMotion><PageHero effect="fireflies" kicker={item.tag} title={<>{item.name.split(" ").slice(0,2).join(" ")}<br/><span className="text-orange">{item.name.split(" ").slice(2).join(" ")}</span></>} description={item.description} image={item.image}/>
    <section className="bg-cream py-16 text-ink"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.2fr_.8fr] md:px-8"><div><div className="mb-8 flex flex-wrap gap-5 text-sm font-bold"><span className="flex items-center gap-2"><Clock3 size={16} className="text-orange"/>{item.duration}</span><span className="flex items-center gap-2"><MapPin size={16} className="text-orange"/>{item.region}</span></div><h2 className="font-display text-3xl font-extrabold">The journey, day by day</h2><div className="mt-8 space-y-5">{item.itinerary.map(([day,title,desc])=><Reveal key={day} className="relative border-l-2 border-orange/30 pb-3 pl-7"><span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-orange"/><span className="text-xs font-extrabold uppercase tracking-widest text-orange">{day}</span><h3 className="mt-2 text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{desc}</p></Reveal>)}</div></div><aside className="h-fit rounded-3xl bg-white p-7 shadow-xl shadow-slate-200/60"><p className="text-xs font-extrabold uppercase tracking-widest text-orange">Plan this journey</p><h3 className="mt-3 font-display text-2xl font-extrabold">Let's make it yours.</h3><p className="mt-3 text-sm leading-6 text-slate-500">Share your dates and group size to receive a current quotation with confirmed details.</p><div className="mt-6 space-y-3">{item.inclusions.map(x=><span key={x} className="flex gap-2 text-sm text-slate-600"><Check size={16} className="shrink-0 text-orange"/>{x}</span>)}</div><Link href={`/contact?package=${item.slug}`} className="btn-primary mt-8 w-full">Enquire about this package <ArrowUpRight size={16}/></Link><p className="mt-4 text-xs leading-5 text-slate-400">{item.note}</p></aside></div></section><CTASection/></PageMotion>;
}
