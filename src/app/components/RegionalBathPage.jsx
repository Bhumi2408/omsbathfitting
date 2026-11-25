import Image from "next/image";
import BlogContent from "./blog/BlogContent";

export function regionalBathMetadata({ slug, metaTitle, description, keyword, image, title }) {
  const path = `/${slug}`;
  return {
    title: metaTitle,
    description,
    keywords: [keyword],
    alternates: { canonical: path },
    openGraph: {
      title: metaTitle,
      description,
      url: path,
      type: "website",
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description,
      images: [image],
    },
  };
}

export default function RegionalBathPage({ page }) {
  return (
    <>
      <section className="bg-black pt-16 sm:pt-20 pb-40 sm:pb-56 lg:pb-72">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
          <h1 className="font-heading text-white font-semibold text-4xl sm:text-5xl lg:text-[64px] leading-[1.08] mb-8 max-w-4xl">
            {page.title}
          </h1>
          <div className="w-16 sm:w-24 h-px bg-[#b99658]" />
        </div>
      </section>

      <div className="bg-white">
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-10 -mt-32 sm:-mt-44 lg:-mt-60">
          <div className="relative aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl ring-1 ring-[#b99658]/30">
            <Image
              src={page.image}
              alt={page.title}
              fill
              preload
              sizes="(min-width: 1200px) 1120px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <article className="max-w-5xl mx-auto px-6 sm:px-10 pt-8 sm:pt-12 pb-16 sm:pb-24 [&_h2]:font-semibold">
          <BlogContent content={page.content} />
        </article>
      </div>
    </>
  );
}
