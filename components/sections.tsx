import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, MapPin, MoveUpRight, Play, Star } from "lucide-react";
import { packages, destinations, faqs, reviews, site } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { BannerFX, type BannerEffect } from "@/components/banner-fx";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="mb-4 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.24em] text-orange"><span className="h-px w-7 bg-orange"/>{children}</div>;
}

export function SectionHeading({ kicker, title, description, light = false }: { kicker: string; title: React.ReactNode; description?: string; light?: boolean }) {
  return <Reveal className="mb-10 max-w-2xl"><Eyebrow>{kicker}</Eyebrow><h2 className={`font-display text-4xl font-extrabold leading-[1.08] tracking-[-.04em] sm:text-5xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>{description && <p className={`mt-5 max-w-xl text-base leading-7 ${light ? "text-slate-300" : "text-slate-500"}`}>{description}</p>}</Reveal>;
}

export function PackageCard({ item, index = 0 }: { item: typeof packages[number]; index?: number }) {
  return <Reveal delay={index * .08} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#10263a]">
    <Link href={`/packages/${item.slug}`} className="block">
      <div className="relative h-64 overflow-hidden">
        <Image src={item.image} alt={item.name} fill className="object-cover transition duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#071522] via-transparent to-black/10"/>
        <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-ink/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">{item.tag}</span>
        <span className="absolute bottom-5 left-5 flex items-center gap-2 text-xs font-semibold text-white"><Clock3 size={14}/>{item.duration}</span>
      </div>
      <div className="p-6"><div className="mb-3 flex items-center gap-2 text-[11px] text-slate-400"><MapPin size={13} className="text-orange"/>{item.region}</div><h3 className="font-display text-2xl font-bold text-white">{item.name}</h3><p className="mt-3 min-h-[52px] text-sm leading-6 text-slate-400">{item.description}</p><div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5"><span className="text-xs font-bold uppercase tracking-wider text-orange">Explore package</span><span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition group-hover:border-orange group-hover:bg-orange"><ArrowUpRight size={17}/></span></div></div>
    </Link>
  </Reveal>;
}

export function HomeHero() {
  return <section className="relative flex min-h-[780px] items-end overflow-hidden bg-ink pb-20 pt-36 sm:min-h-[850px] sm:pb-28">
    <Image src="https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=2400&q=90" alt="Kashmir lake and mountain landscape" fill priority className="object-cover object-center"/>
    <div className="absolute inset-0 bg-gradient-to-r from-[#061321]/95 via-[#071522]/65 to-[#071522]/10"/>
    <div className="absolute inset-0 bg-gradient-to-t from-[#071522] via-transparent to-[#071522]/25"/>
    <div className="absolute right-[12%] top-[28%] hidden h-64 w-64 rounded-full border border-white/15 lg:block"><div className="absolute inset-5 rounded-full border border-white/10"/><div className="absolute left-1/2 top-[-5px] h-2.5 w-2.5 rounded-full bg-orange shadow-glow"/></div>
    <BannerFX effect="home"/>
    <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
      <Reveal><div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-white backdrop-blur"><span className="h-2 w-2 rounded-full bg-orange"/>Your Kashmir journey starts here</div></Reveal>
      <Reveal delay={.1}><h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[.98] tracking-[-.055em] text-white sm:text-7xl lg:text-[90px]">Go beyond the<br/><span className="text-orange">ordinary.</span> Find your<br/>kind of wild.</h1></Reveal>
      <Reveal delay={.2}><p className="mt-7 max-w-lg text-base leading-7 text-slate-200 sm:text-lg">From Kashmir's quiet valleys to meaningful journeys around Katra, let the mountains set the pace.</p></Reveal>
      <Reveal delay={.3}><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/packages" className="btn-primary">Explore journeys <ArrowUpRight size={17}/></Link><Link href="/contact" className="btn-outline">Talk to a trip planner <ArrowRight size={17}/></Link></div></Reveal>
      <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/20 pt-6 text-xs font-semibold text-slate-300"><span className="flex items-center gap-2"><MapPin size={15} className="text-orange"/>Katra, Jammu & Kashmir</span><span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-orange"/>Kashmir & Himalayan journeys</span><span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-orange"/>Personal trip coordination</span></div>
    </div>
    <a href="#trust" className="absolute bottom-7 right-8 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] text-white/70 lg:flex">Scroll to explore <ArrowDown size={15}/></a>
  </section>;
}

export function TrustSection() {
  return <section id="trust" className="bg-cream py-20 text-ink"><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><Eyebrow>Confidence comes first</Eyebrow><h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Good trips begin<br/>with <span className="text-orange">good people.</span></h2><p className="mt-5 max-w-md leading-7 text-slate-600">Choose a travel partner who listens, plans clearly and helps you understand the details before you set off.</p><Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold">Get to know Satyam <ArrowUpRight size={16}/></Link></div><div className="grid gap-4 sm:grid-cols-2">{reviews.map((r,i)=><a key={r.source} href={r.url} target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"><div className="flex items-center justify-between"><span className="font-display text-xl font-extrabold">{r.source}</span><ArrowUpRight className="text-orange"/></div><div className="mt-7 flex gap-1 text-orange">{[1,2,3,4,5].map(n=><Star key={n} size={16} fill="currentColor"/>)}</div><h3 className="mt-3 font-bold">{r.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{r.description}</p><span className="mt-5 inline-block text-xs font-extrabold text-orange">Open review profile →</span></a>)}</div></div><p className="mt-6 text-xs text-slate-400">Review links are search/listing placeholders. Add the verified business profile URLs and actual ratings before launch.</p></div></section>;
}

export function FeaturedPackage() {
  const item = packages[0];
  return <section className="bg-ink py-24"><div className="mx-auto max-w-7xl px-5 md:px-8"><SectionHeading kicker="The signature route" title={<>One journey.<br/><span className="text-orange">A thousand memories.</span></>} description="A Kashmir and Katra circuit designed to bring mountain landscapes and a meaningful pilgrimage journey into one considered itinerary." light/><Reveal><div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-[#10263a] lg:grid-cols-[1.15fr_.85fr]"><div className="relative min-h-[360px]"><Image src={item.image} alt={item.name} fill className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent"/><span className="absolute bottom-6 left-6 rounded-full bg-orange px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-white">Featured journey</span></div><div className="flex flex-col justify-center p-7 sm:p-11"><span className="text-xs font-bold uppercase tracking-[.2em] text-orange">{item.duration}</span><h3 className="mt-4 font-display text-4xl font-extrabold leading-tight text-white">{item.name}</h3><p className="mt-5 leading-7 text-slate-400">{item.description}</p><div className="mt-7 grid gap-3">{item.highlights.map(x=><span key={x} className="flex items-center gap-3 text-sm text-slate-200"><Check size={16} className="text-orange"/>{x}</span>)}</div><Link href={`/packages/${item.slug}`} className="btn-primary mt-9 w-fit">View this journey <ArrowUpRight size={17}/></Link></div></div></Reveal></div></section>;
}

export function PackagesSection() {
  return <section className="bg-[#0a1b2a] py-24"><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeading kicker="Find your route" title={<>Journeys for every<br/><span className="text-orange">kind of explorer.</span></>} description="Start with a route that speaks to you. Every plan can be discussed and confirmed around your dates." light/><Link href="/packages" className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-orange">All packages <ArrowUpRight size={17}/></Link></div><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{packages.map((p,i)=><PackageCard key={p.slug} item={p} index={i}/>)}</div></div></section>;
}

export function DestinationsSection() {
  return <section className="bg-[#ff6b35] py-24 text-white"><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div className="[&_div]:text-white/85 [&_span.bg-orange]:bg-white/85 [&_p]:text-white/90"><SectionHeading kicker="Places with a pull" title={<>A little closer<br/>to <span className="text-ink">somewhere wild.</span></>} description="Explore the landscapes and towns that make a journey through the region unforgettable." light/></div><Link href="/destinations" className="mb-10 inline-flex items-center gap-2 text-sm font-extrabold text-white hover:text-ink">Discover destinations <ArrowUpRight size={17}/></Link></div><div className="grid gap-4 md:grid-cols-6">{destinations.slice(0,4).map((d,i)=><Reveal key={d.name} delay={i*.07} className={`group relative min-h-[300px] overflow-hidden rounded-3xl md:col-span-3`}><Link href="/destinations" className="absolute inset-0"><Image src={d.image} alt={d.name} fill className="object-cover transition duration-700 group-hover:scale-110"/><div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent"/><div className="absolute bottom-0 p-6"><p className="text-xs font-bold uppercase tracking-widest text-orange">{d.subtitle}</p><h3 className="mt-2 font-display text-3xl font-extrabold text-white">{d.name}</h3><p className="mt-2 max-w-sm text-sm text-white/75">{d.text}</p></div><span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white transition group-hover:bg-orange group-hover:border-orange"><ArrowUpRight size={17}/></span></Link></Reveal>)}</div></div></section>;
}

export function VideoReviews() {
  return <section className="bg-ink py-24"><div className="mx-auto max-w-7xl px-5 md:px-8"><SectionHeading kicker="Stories from the road" title={<>The best memories<br/>are <span className="text-orange">shared.</span></>} description="Hear directly from travellers. Add your original customer videos to turn this section into a living wall of experiences." light/><div className="grid gap-5 md:grid-cols-2"><div className="relative min-h-[330px] overflow-hidden rounded-3xl"><Image src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85" alt="Mountain travel experience" fill className="object-cover"/><div className="absolute inset-0 bg-ink/35"/><div className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full border border-white/60 bg-white/15 text-white backdrop-blur"><Play fill="currentColor"/></span></div><span className="absolute bottom-6 left-6 text-sm font-bold text-white">Traveller story · Video slot 01</span></div><div className="flex min-h-[330px] flex-col justify-between rounded-3xl border border-white/10 bg-panel p-8"><div><Eyebrow>Real journeys, real voices</Eyebrow><h3 className="font-display text-3xl font-extrabold text-white">Your next favourite story could be yours.</h3><p className="mt-4 leading-7 text-slate-400">Replace these visual placeholders with customer-approved video testimonials. Link each play button to the original YouTube, Instagram or hosted video.</p></div><Link href="/contact" className="btn-primary mt-8 w-fit">Share your experience <ArrowUpRight size={17}/></Link></div></div></div></section>;
}

export function CTASection() {
  return <section className="relative overflow-hidden bg-orange py-20"><div className="absolute -right-20 -top-40 h-[500px] w-[500px] rounded-full border border-white/20"/><div className="absolute -right-4 -top-24 h-[350px] w-[350px] rounded-full border border-white/20"/><div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 md:flex-row md:items-center md:px-8"><div><p className="text-xs font-extrabold uppercase tracking-[.25em] text-white/75">Your next chapter is out there</p><h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">Let's make a plan<br/>worth getting lost in.</h2></div><Link href="/contact" className="inline-flex w-fit items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white hover:text-ink">Start planning <ArrowUpRight size={18}/></Link></div></section>;
}

export function FAQSection() {
  return <section className="bg-cream py-24 text-ink"><div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[.8fr_1.2fr] md:px-8"><div><SectionHeading kicker="A few helpful answers" title={<>Before you<br/><span className="text-orange">take off.</span></>} description="A little clarity now makes for a better journey later."/></div><div className="space-y-3">{faqs.map(([q,a],i)=><details key={q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-orange/50"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold"><span>{q}</span><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-orange transition group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-4 text-sm leading-7 text-slate-500">{a}</p></details>)}</div></div></section>;
}

export function HomePage() {
  return <><HomeHero/><TrustSection/><FeaturedPackage/><PackagesSection/><DestinationsSection/><VideoReviews/><CTASection/><FAQSection/></>;
}

export function PageHero({ kicker, title, description, image, effect }: { kicker: string; title: React.ReactNode; description: string; image?: string; effect?: BannerEffect }) {
  return <section className="relative flex min-h-[540px] items-end overflow-hidden bg-ink pb-16 pt-36"><div className="absolute inset-0">{image && <Image src={image} alt="" fill className="object-cover opacity-45"/>}<div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30"/><div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent"/></div>{effect && <BannerFX effect={effect}/>}<div className="relative mx-auto w-full max-w-7xl px-5 md:px-8"><Eyebrow>{kicker}</Eyebrow><h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-[-.05em] text-white sm:text-7xl">{title}</h1><p className="mt-6 max-w-2xl text-base leading-7 text-slate-300">{description}</p></div></section>;
}
