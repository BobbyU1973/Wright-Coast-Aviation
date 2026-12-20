import Image from "next/image";
import Link from "next/link";
import { ButtonAnchor } from "@/components/site/button-anchor";
import { ButtonLink } from "@/components/site/button-link";
import { HeroBackgroundVideo } from "@/components/site/hero-background-video";
import { JsonLd } from "@/components/site/json-ld";
import { SectionHeading } from "@/components/site/section-heading";
import { TestimonialCard } from "@/components/site/testimonial-card";
import {
  getServices,
  getSiteContent,
  getTestimonials
} from "@/lib/cms";
import { serviceJsonLd } from "@/lib/seo";
import { isApparelService } from "@/lib/services";

export const revalidate = 60;

export default async function HomePage() {
  const [content, services, testimonials] = await Promise.all([
    getSiteContent(),
    getServices({ featured: true }),
    getTestimonials({ featured: true })
  ]);

  return (
    <main>
      <JsonLd
        data={serviceJsonLd(services.filter((service) => !isApparelService(service)))}
      />

      <section className="relative overflow-hidden bg-[var(--navy)] lg:min-h-[78svh]">
        <div className="relative aspect-video w-full overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src="/images/wca-homepage-video-poster.jpg"
            alt="A Wright Coast Aviation aircraft in flight over the Outer Banks"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <HeroBackgroundVideo />
        </div>
        <div className="hero-overlay absolute inset-0 hidden lg:block" />
        <div className="container-page relative z-10 flex items-center py-8 lg:min-h-[78svh] lg:py-16">
          <div className="fade-up max-w-3xl text-white">
            <Image
              src="/brand/wright-coast-aviation-logo-display.png"
              alt="Wright Coast Aviation"
              width={300}
              height={255}
              priority
              className="mb-5 hidden h-[148px] w-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.38)] lg:block"
            />
            <p className="text-sm font-bold uppercase text-[var(--sun)]">
              {content.hero_eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:mt-4 lg:text-6xl">
              {content.hero_headline}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/88 sm:text-lg lg:mt-5 lg:text-xl lg:leading-8">
              {content.hero_subheadline}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8">
              <ButtonAnchor href={content.flightcircle_url}>
                {content.primary_cta_label}
              </ButtonAnchor>
              <ButtonLink href="/services">{content.secondary_cta_label}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <SectionHeading title={content.intro_heading}>
            <p>{content.intro_text}</p>
            <ButtonLink href="/gallery#flight-videos" variant="ghost" className="mt-5">
              Watch flight videos
            </ButtonLink>
          </SectionHeading>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              [
                "Birthplace of Flight",
                "Outer Banks aviation history",
                "/learn-to-fly"
              ],
              ["Vacation adventure", "A memory beyond the beach", "/services"],
              [
                "Local training",
                "For full-time and part-time residents",
                "/learn-to-fly"
              ]
            ].map(([value, label, href]) => (
              <Link
                key={label}
                href={href}
                className="focus-ring rounded-[8px] border border-[var(--line)] bg-[#f7fbff] p-5"
              >
                <p className="text-2xl font-bold text-[var(--navy)]">{value}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <div className="flex flex-col gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Reviews"
                title="The kind of story people tell long after vacation."
              />
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
