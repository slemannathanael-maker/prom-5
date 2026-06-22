import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const photos = [
  { id: "1765229281318-61b1df8d3493", size: "col-span-2 row-span-2", label: "Prom night" },
  { id: "1765229279946-f265fa703385", size: "col-span-1 row-span-1", label: "Graduation" },
  { id: "1765229281480-b0b29b245370", size: "col-span-1 row-span-1", label: "Homecoming" },
  { id: "1765229280816-f8e55ac050e8", size: "col-span-1 row-span-2", label: "Senior night" },
  { id: "1776911512260-b9c30702d2c2", size: "col-span-1 row-span-1", label: "Prom" },
  { id: "1775036191399-495d67c7e861", size: "col-span-1 row-span-1", label: "Graduation" },
  { id: "1765229281558-b0a2555894af", size: "col-span-2 row-span-1", label: "Celebration" },
  { id: "1776142750635-291577a4d973", size: "col-span-1 row-span-1", label: "Prom" },
  { id: "1765229279829-2d761e6cc816", size: "col-span-1 row-span-1", label: "Homecoming" },
  { id: "1765229280917-a49e8b80d067", size: "col-span-2 row-span-1", label: "Senior night" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="pt-20 pb-16 px-6 border-b border-border bg-mist">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">Gallery</p>
            <h1 className="font-display text-6xl md:text-8xl font-bold text-ink leading-[0.9] tracking-tight">
              The nights<br /><span className="italic text-purple">we framed.</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-4 auto-rows-[220px] gap-3">
          {photos.map(({ id, size, label }, i) => (
            <FadeIn key={id} delay={i * 40} direction="none" className={size}>
              <div className="relative w-full h-full overflow-hidden group">
                <Image
                  src={`${UNSPLASH}${id}?w=800&h=800&fit=crop&q=80`}
                  alt={label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-purple-deep/0 group-hover:bg-purple-deep/20 transition-colors duration-500" />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-purple-deep text-center">
        <FadeIn>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white italic mb-4">Want your event here?</h2>
          <p className="text-white/50 text-sm mb-8">Prom, graduation, homecoming, and more.</p>
          <Link
            href="/contact"
            className="inline-block bg-gold text-ink px-10 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-white transition-colors"
          >
            Book Your Date
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
