import { packages } from "@/lib/content";
import { PackageCard, PageHero, CTASection } from "@/components/sections";
import { PageMotion } from "@/components/motion";
export default function PackagesPage() {
  return <PageMotion><PageHero effect="snow" kicker="Find your journey" title={<>A route for<br/><span className="text-orange">every kind of curious.</span></>} description="Explore our Kashmir and Katra journey ideas. Each package is a starting point for a conversation and a confirmed, personalised quotation." image="https://images.unsplash.com/photo-1566837497312-7be4a667b827?auto=format&fit=crop&w=2000&q=85"/><section className="bg-[#0a1b2a] py-20"><div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-2 xl:grid-cols-3 md:px-8">{packages.map((p,i)=><PackageCard key={p.slug} item={p} index={i}/>)}</div><p className="mx-auto mt-8 max-w-7xl px-5 text-xs text-slate-500 md:px-8">Package durations and descriptions are editable planning examples. Confirm current price, availability, inclusions and final itinerary with Satyam before booking.</p></section><CTASection/></PageMotion>;
}
