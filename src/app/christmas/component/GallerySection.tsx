"use client";

import React from "react";
import Image from "next/image";

interface GalleryImage {
  image?: string;
  alt?: string;
  /** Tile size chosen in the CMS. */
  size?: "standard" | "large" | "wide";
  /** Raw grid classes (used by the built-in defaults). */
  span?: string;
}

// Full class strings so Tailwind keeps them in the build.
const SIZE_CLASSES: Record<string, string> = {
  standard: "",
  large: "col-span-2 row-span-2",
  wide: "col-span-2 lg:col-span-2",
};

interface GallerySectionProps {
  data?: {
    tagline?: string;
    heading?: string;
    headingHighlight?: string;
    images?: GalleryImage[];
  };
}

export const GallerySection = ({ data }: GallerySectionProps) => {
  const tagline = data?.tagline || "Visual Feast";
  const heading = data?.heading || "Christmas Looks Good at";
  const headingHighlight = data?.headingHighlight || "Seven Stars";

  const defaultImages: GalleryImage[] = [
    {
      image: "https://res.cloudinary.com/mbip34n2/image/upload/v1796120191/seven_star/1796120187288-christmas-partyPub.webp",
      alt: "The pub interior glowing on a frosty winter evening",
      span: "col-span-2 row-span-2",
    },
    { image: "https://res.cloudinary.com/mbip34n2/image/upload/v1796120193/seven_star/1796120188817-christmas-Christamas3.webp", alt: "Chrismas celebration beer on the table" },
    { image: "https://res.cloudinary.com/mbip34n2/image/upload/v1796120194/seven_star/1796120190359-christmas-Christmas-party-new.webp", alt: "Christmas party table" },
    { image: "https://res.cloudinary.com/mbip34n2/image/upload/v1796120195/seven_star/1796120191574-christmas-chrismasCelebration.webp", alt: "Mulled wine with orange and cinnamon on the bar" },
    { image: "https://res.cloudinary.com/mbip34n2/image/upload/v1796120197/seven_star/1796120192812-christmas-ChristmasDay.webp", alt: "Christmas Day table setting with candles and a decorated tree" },
    { image: "https://res.cloudinary.com/mbip34n2/image/upload/v1796120198/seven_star/1796120194351-christmas-FirePlace.webp", alt: "The fireside snug decorated for Christmas" },
    { image: "https://res.cloudinary.com/mbip34n2/image/upload/v1796120199/seven_star/1796120195468-christmas-ChrismasBeer.webp", alt: "Christmas lunch table" },
    {
      image: "https://res.cloudinary.com/mbip34n2/image/upload/v1796120201/seven_star/1796120197207-christmas-party-pub.webp",
      alt: "Friends toasting at a Christmas party in the pub",
      span: "col-span-2 lg:col-span-2",
    },
  ];

  const images = data?.images?.length ? data.images : defaultImages;

  return (
    <section id="gallery" className="reveal-section py-24 lg:py-32 bg-[#FAF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase font-bold text-[#7A2530]">
            {tagline}
          </span>
          <span className="block w-12 h-px bg-[#C9A66B] mx-auto mt-5" />
          <h2 className="mt-6 font-serif text-4xl sm:text-5xl leading-tight text-[#0E2A1E]">
            {heading} <span className="italic text-[#C9A66B]">{headingHighlight}</span>
          </h2>
        </div>

        <div className="mt-16 grid auto-rows-[200px] sm:auto-rows-[250px] grid-cols-2 lg:grid-cols-4 gap-5">
          {images.map((g, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden ${
                g.size ? SIZE_CLASSES[g.size] ?? "" : g.span || ""
              }`}
            >
              <Image
                src={g.image || "https://res.cloudinary.com/mbip34n2/image/upload/v1796120248/seven_star/1796120242914-christmas-hero-fireplace.webp"}
                alt={g.alt || "Seven Stars Christmas"}
                fill
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
