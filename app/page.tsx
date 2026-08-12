import Image from "next/image";
import { BrandMark } from "@/components/brand-mark";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

const sections = {
  who: {
    title: "Who We Are",
    paragraphs: [
      "Maanishadha Films is a Kerala-based creative film collective that produces music videos, commercials, branded content, and cinematic visual campaigns. Founded in 2015, we’ve spent over a decade helping shape the visual culture of Kerala’s hip-hop movement.",
      "From the underground scene to major record labels and national brands, we’ve remained committed to creating films with purpose, originality, and lasting impact. We don’t just make videos—we build identities, create worlds, and tell stories that become part of an artist’s journey.",
    ],
  },
  philosophy: {
    title: "Our Creative Philosophy",
    paragraphs: [
      "At Maanishadha, we don’t just create music videos—we build worlds. Every artist has a unique identity waiting to be discovered. Our process begins by understanding who they are, what they represent, and the emotional universe surrounding their music.",
      "From there, we craft a visual language through narrative, styling, locations, production design, movement, and cinematography—ensuring every creative decision serves the story. Substance over style. Identity over trends. World-building over aesthetics.",
    ],
  },
  name: {
    title: "More Than a Name",
    paragraphs: [
      "Maanishadha is more than a name—it is a philosophy. Inspired by the phrase “Mā Niṣāda,” the opening words of the first verse of the Ramayana, the name symbolizes the moment when raw human emotion transformed into timeless art.",
      "For us, every project is a new beginning. We draw inspiration from Kerala’s people, traditions, language, music, and everyday emotions, shaping stories that feel both culturally honest and universally relatable.",
    ],
  },
  worlds: {
    title: "Worlds We’ve Built",
    paragraphs: [
      "Founded in 2015 during the early rise of Kerala’s hip-hop movement, Maanishadha helped pioneer concept-driven music videos in the region—bringing cinematic storytelling, symbolic imagery, and narrative filmmaking into its visual culture.",
      "Over the past decade, we have collaborated with Def Jam, Think Music, Sony Music, Azadi Records, and Karupp Records, and with influential artists including Dabzee and Thirumali. Our work has expanded into campaigns for Malayalam films such as RDX and a national campaign for Yippee!.",
      "With more than 60 music videos across music, advertising, and branded content, we continue to craft work that is cinematic, meaningful, culturally rooted, and built to leave a lasting impression.",
    ],
  },
};

function CopyBlock({ id, title, paragraphs, className = "" }: { id: string; title: string; paragraphs: string[]; className?: string }) {
  return (
    <Reveal className={`relative z-10 max-w-[42rem] ${className}`}>
      <h2 id={id} className="mb-5 text-[clamp(1.25rem,2.2vw,2rem)] font-semibold tracking-[-0.035em] text-white">{title}</h2>
      <div className="space-y-4 text-[clamp(0.86rem,1.15vw,1rem)] leading-[1.72] text-white/72">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Reveal>
  );
}

export default function Home() {
  return (
    <main className="overflow-clip bg-canvas">
      <section className="grid min-h-[88svh] place-items-center px-6 pb-[16vh] pt-[10vh]" aria-label="Maanishadha Films">
        <Reveal>
          <BrandMark tone="blue" size="md" />
        </Reveal>
      </section>

      <section className="relative mx-auto min-h-[44rem] max-w-[100rem] px-7 pb-32 sm:px-12 lg:px-20">
        <CopyBlock id="who-heading" {...sections.who} className="ml-auto mr-auto pt-4 lg:ml-[9%] lg:mr-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-canvas to-transparent" />
      </section>

      <section className="chapter min-h-[112svh]" aria-labelledby="philosophy-heading">
        <Image src="/images/ritual.jpg" alt="A film director and performers on a dramatically lit set" fill priority sizes="100vw" className="object-cover object-[48%_52%]" />
        <div className="chapter-shade" />
        <CopyBlock id="philosophy-heading" {...sections.philosophy} className="absolute inset-x-7 bottom-[11%] sm:inset-x-12 lg:left-[14%] lg:right-auto lg:w-[42rem]" />
      </section>

      <section className="chapter min-h-[125svh]" aria-labelledby="name-heading">
        <Image src="/images/portrait.jpg" alt="A filmmaker wearing a headset on set" fill sizes="100vw" className="object-cover grayscale object-[48%_50%]" />
        <div className="chapter-shade chapter-shade-deep" />
        <CopyBlock id="name-heading" {...sections.name} className="absolute inset-x-7 top-[10%] sm:inset-x-12 lg:left-[14%] lg:right-auto lg:top-[13%] lg:w-[39rem]" />
        <Reveal className="absolute bottom-[8%] left-1/2 z-10 -translate-x-1/2">
          <BrandMark tone="sand" size="lg" className="rotate-90 shadow-[0_14px_40px_rgba(0,0,0,.35)]" />
        </Reveal>
      </section>

      <section className="chapter min-h-[122svh]" aria-labelledby="worlds-heading">
        <Image src="/images/directing.jpg" alt="A director points across an active film set" fill sizes="100vw" className="object-cover object-[52%_46%]" />
        <div className="chapter-shade" />
        <CopyBlock id="worlds-heading" {...sections.worlds} className="absolute inset-x-7 bottom-[8%] sm:inset-x-12 lg:left-[14%] lg:right-auto lg:w-[45rem]" />
      </section>

      <footer className="chapter min-h-[72svh]">
        <Image src="/images/portrait.jpg" alt="Maanishadha filmmaker on set" fill sizes="100vw" className="object-cover grayscale object-[50%_35%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/15 to-black/80" />
        <Reveal className="absolute inset-x-6 bottom-[12%] z-10 flex items-center justify-center gap-3 sm:gap-5">
          <p className="text-[clamp(2rem,6vw,5rem)] font-semibold lowercase tracking-[-0.055em] text-white">contact us</p>
          <Button asChild size="icon" className="size-11 shrink-0 md:size-14" aria-label="Email Maanishadha Films">
            <a href="mailto:contact@manishadha.com">
              <Image src="/images/mark-tall.png" alt="" width={18} height={38} className="h-5 w-auto invert md:h-6" aria-hidden="true" />
            </a>
          </Button>
        </Reveal>
      </footer>
    </main>
  );
}
