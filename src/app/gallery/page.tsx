import type { Metadata } from "next";
import { ButtonAnchor } from "@/components/site/button-anchor";
import { FlightVideoPreviews } from "@/components/site/flight-video-previews";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { getGalleryPhotos } from "@/lib/cms";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { getFeaturedVideos } from "@/lib/youtube-playlist";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Watch Wright Coast Aviation discovery flight and training videos and browse aircraft, cockpit, and Manteo airport photos.",
  path: "/gallery"
});

export const revalidate = 60;

export default async function GalleryPage() {
  const [photos, videos] = await Promise.all([getGalleryPhotos(), getFeaturedVideos()]);

  return (
    <main>
      <section className="bg-white py-16">
        <div className="container-page max-w-4xl">
          <p className="text-sm font-bold uppercase text-[var(--sky)]">
            Gallery
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
            A closer look at where your Outer Banks flight begins.
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            Watch discovery flights and training from the cockpit, then browse
            aircraft and hangar photos from Dare County Regional Airport in Manteo.
          </p>
        </div>
      </section>

      <section id="flight-videos" aria-labelledby="flight-videos-heading" className="scroll-mt-24 border-y border-[var(--line)] py-12 sm:py-16">
        <div className="container-page">
          <h2 id="flight-videos-heading" className="mb-6 text-3xl font-bold sm:text-4xl">
            Flight videos
          </h2>
          <FlightVideoPreviews videos={videos} />
          <div className="mt-6 flex justify-center">
            <ButtonAnchor href={siteConfig.social.youtube} variant="ghost">
              See more videos here
            </ButtonAnchor>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <GalleryGrid photos={photos} />
        </div>
      </section>
    </main>
  );
}
