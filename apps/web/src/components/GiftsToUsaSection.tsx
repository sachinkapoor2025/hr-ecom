import Image from "next/image";
import Link from "next/link";

export type FestivalCategoryCard = {
  href: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
};

export function GiftsToUsaSection({ cards }: { cards: readonly FestivalCategoryCard[] }) {
  return (
    <div className="bg-white">
      <section className="bg-white" aria-labelledby="gifts-to-usa-heading">
        <div className="mx-auto max-w-7xl px-4 pt-12 md:pt-16">
          <h1 id="gifts-to-usa-heading" className="text-center font-serif text-3xl font-bold text-[#183a68] sm:text-4xl">
            Gifts to USA
          </h1>
        </div>
      </section>
      <section className="bg-white" aria-label="Festival categories">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 md:pb-16">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {cards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                aria-label={card.title}
                className="block overflow-hidden rounded-2xl border border-[#eadfce] bg-[#fbf8f3] transition hover:border-[#183a68]/30"
              >
                <span className="relative block aspect-square bg-[#fbf8f3]">
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    quality={65}
                    className="object-contain object-center"
                    sizes="(max-width: 639px) 100vw, 30vw"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
