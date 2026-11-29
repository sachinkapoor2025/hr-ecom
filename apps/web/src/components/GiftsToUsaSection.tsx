import Image from "next/image";
import Link from "next/link";

export type UsaGiftCard = {
  href: string;
  title: string;
  imageSrc?: string;
  imageAlt: string;
};

export function GiftsToUsaSection({ cards }: { cards: readonly UsaGiftCard[] }) {
  return (
    <section className="bg-white" aria-labelledby="gifts-to-usa-heading">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <h2 id="gifts-to-usa-heading" className="font-serif text-3xl text-[#183a68] sm:text-4xl">
          Gifts to USA
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.href} className="flex flex-col overflow-hidden rounded-2xl border border-[#eadfce] bg-[#fbf8f3]">
              <Link href={card.href} className="relative block aspect-[4/3] bg-[#f6f3ee]">
                {card.imageSrc ? (
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    className="object-contain p-6"
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                ) : null}
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-semibold leading-snug text-[#183a68]">{card.title}</h3>
                <Link
                  href={card.href}
                  className="mt-5 inline-flex w-fit items-center rounded-full bg-[#183a68] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#102848]"
                >
                  Shop Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
