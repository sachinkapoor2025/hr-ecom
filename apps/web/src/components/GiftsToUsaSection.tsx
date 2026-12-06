import Image from "next/image";
import Link from "next/link";

export type UsaGiftCard = {
  href: string;
  title: string;
  imageSrc?: string;
  imageAlt: string;
  productName?: string;
};

export function GiftsToUsaSection({ cards }: { cards: readonly UsaGiftCard[] }) {
  return (
    <section className="bg-white" aria-labelledby="gifts-to-usa-heading">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <h1 id="gifts-to-usa-heading" className="text-center font-serif text-3xl text-[#183a68] sm:text-4xl">
          Gifts to USA
        </h1>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.href} className="overflow-hidden rounded-2xl border border-[#eadfce] bg-[#fbf8f3]">
              <Link href={card.href} className="block">
                <span className="relative block aspect-[4/3] bg-[#f6f3ee]">
                  {card.imageSrc ? (
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      className="h-full w-full object-cover object-center"
                      sizes="(min-width: 768px) 30vw, 100vw"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-[#183a68] px-6 text-center font-serif text-4xl text-white">
                      {card.title}
                    </span>
                  )}
                </span>
                <h3 className="px-5 pt-4 text-center text-xl font-semibold leading-snug text-[#183a68]">{card.title}</h3>
                {card.productName ? (
                  <p className="px-5 pb-4 text-center text-sm text-slate-600">{card.productName}</p>
                ) : (
                  <span className="block pb-4" />
                )}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
