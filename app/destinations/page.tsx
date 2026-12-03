import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { destinations } from "@/lib/content";
import { PageHero, CTASection, Eyebrow } from "@/components/sections";
import { PageMotion, Reveal } from "@/components/motion";
export default function DestinationsPage() {
 return <PageMotion><PageHero effect="boat" kicker="Places with a pull" title={<>Find your way<br/>to <span className="text-orange">somewhere wild.</span></>} description="From the lakeside character of Srinagar to mountain scenery in Gulmarg and the valleys around Pahalgam, discover the region at your own pace." image="https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=2000&q=85"/><section className="bg-cream py-20 text-ink"><div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 md:px-8">{destinations.map((d,i)=><Reveal key={d.name} delay={i*.06} className="group overflow-hidden rounded-3xl bg-white"><div className="relative h-72 overflow-hidden"><Image src={d.image} alt={d.name} fill className="object-cover transition duration-700 group-hover:scale-105"/></div><div className="p-7"><Eyebrow>{d.subtitle}</Eyebrow><h2 className="font-display text-3xl font-extrabold">{d.name}</h2><p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">{d.text}</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold">Plan a visit <ArrowUpRight size={16} className="text-orange"/></Link></div></Reveal>)}</div></section><CTASection/></PageMotion>;
}
