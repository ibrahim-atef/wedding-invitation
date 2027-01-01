import { ArrowUpLeft } from 'lucide-react'
import { config } from '../config'
import { Reveal } from './DecorativeElements'

/** Venue: a title and one quiet link, in the same hairline style as the date row. */
export default function LocationSection() {
  return (
    <Reveal className="text-center">
      <h2 className="font-display text-2xl font-bold text-burgundy sm:text-3xl">مكان فرحتنا</h2>
      <p className="mt-2 font-display text-xl text-cocoa sm:text-2xl">{config.venueName}</p>
      <a
        href={config.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-4 inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap border-y border-gold/70 px-6 text-base text-cocoa transition-colors duration-300 hover:border-burgundy hover:text-burgundy active:text-burgundy sm:text-lg"
      >
        <span>افتح الموقع على <bdi className="latin text-[1.1em]">Google Maps</bdi></span>
        <ArrowUpLeft size={16} strokeWidth={1.5} className="text-gold transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </Reveal>
  )
}
