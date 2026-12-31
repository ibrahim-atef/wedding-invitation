import { ArrowUpLeft, MapPin } from 'lucide-react'
import { config } from '../config'
import { Reveal } from './DecorativeElements'

export default function LocationSection() {
  return (
    <section className="grain relative px-6 pb-24 pt-14 text-center"
      style={{ background: 'linear-gradient(180deg,#faf7f0 0%,#f4eadb 100%)' }}>
      <div className="mx-auto max-w-sm">
        <Reveal>
          <div className="relative mx-auto grid h-24 w-24 place-items-center">
            {[0, 1].map((i) => (
              <span key={i} className="ring absolute inset-0 rounded-full border border-gold"
                style={{ animation: `ring 3.2s ease-out ${i * 1.6}s infinite` }} />
            ))}
            <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/70 bg-ivory text-burgundy">
              <MapPin size={30} strokeWidth={1.3} />
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl font-bold text-burgundy">مكان فرحتنا</h2></Reveal>
        <Reveal delay={0.15}><p className="mt-2 font-display text-xl text-cocoa/80">نتشرف بحضوركم</p></Reveal>
        <Reveal delay={0.2} className="mt-8">
          <a
            href={config.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="group inline-flex min-h-14 w-full max-w-[19rem] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-burgundy px-5 text-base font-medium text-ivory shadow-[0_14px_34px_-12px_rgba(100,43,58,.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#7a3547] active:scale-[.98] sm:max-w-sm sm:text-lg"
          >
            <span>افتح الموقع على <bdi className="latin text-[1.05em]">Google Maps</bdi></span>
            <ArrowUpLeft size={18} className="transition group-hover:-translate-y-0.5 group-hover:-translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
