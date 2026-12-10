import { useState } from "react";
import { Play } from "lucide-react";
import Link from "@/components/Link";
import PageBreadcrumb from "../components/PageBreadcrumb";
import CTABand from "../components/CTABand";
import Seo from "../components/Seo";
import VideoModal, { getEmbedUrl, getVideoThumbnail } from "../components/VideoModal";
import { PORTFOLIO, PORTFOLIO_FILTERS } from "../data/site";
import latestVideosData from "../data/latestVideos.json";
import { videoListSchema } from "../data/seo";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [activeVideo, setActiveVideo] = useState(null);
  const items = filter === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.cat === filter);
  const latestVideo = latestVideosData.videos[0];
  // Everything else pulled from the channel — shown in its own grid below
  // rather than mixed into the curated PORTFOLIO grid.
  const moreVideos = latestVideosData.videos.slice(1);

  return (
    <>
      <Seo
        title="Our Work | Video & Photo Portfolio | YTWC"
        description="Explore YTWC's portfolio — corporate films, ad films, industrial shoots, photography and drone work from across Gurgaon and Delhi NCR."
        path="/portfolio"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Portfolio" }]}
        schemas={videoListSchema(latestVideosData.videos)}
      />
      <div className="h-20" />
      <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Portfolio" }]} />

      <section className="py-16 md:py-24" data-testid="portfolio-section">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Selected Projects</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">Our Work</h1>
          <p className="mt-5 text-white/60 text-lg max-w-2xl">Corporate films, ad films, industrial shoots, photography and drone cinematography from across Gurgaon and Delhi NCR.</p>

          {/* Latest upload, pulled automatically from youtube.com/@YTWC-Studio at build time */}
          {latestVideo && (
            <button
              type="button"
              data-testid="latest-youtube-upload"
              onClick={() => setActiveVideo({ videoUrl: latestVideo.url, title: latestVideo.title })}
              className="group relative mt-10 w-full overflow-hidden aspect-[21/9] block text-left"
            >
              <img
                src={latestVideo.thumbnail}
                alt={latestVideo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-gold text-black flex items-center justify-center">
                  <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase tracking-widest text-gold">Latest Upload · YTWC on YouTube</span>
                <p className="font-serif text-xl sm:text-2xl text-white mt-1">{latestVideo.title}</p>
              </div>
            </button>
          )}

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mt-10 mb-12">
            {PORTFOLIO_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`filter-${f.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-5 py-2.5 text-xs uppercase tracking-wider border transition-colors ${
                  filter === f ? "bg-gold text-black border-gold" : "border-white/15 text-white/70 hover:border-gold/50 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {items.map((p, i) => {
              const hasVideo = Boolean(getEmbedUrl(p.videoUrl));
              const thumb = hasVideo ? getVideoThumbnail(p.videoUrl) : null;
              const Wrapper = hasVideo ? "button" : "div";
              return (
                <Wrapper
                  key={p.title}
                  type={hasVideo ? "button" : undefined}
                  data-testid="portfolio-item"
                  onClick={hasVideo ? () => setActiveVideo(p) : undefined}
                  className={`group relative block w-full text-left overflow-hidden mb-6 break-inside-avoid ${i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"} ${hasVideo ? "cursor-pointer" : ""}`}
                >
                  <img
                    src={thumb || p.img}
                    alt={p.alt}
                    loading="lazy"
                    onError={(e) => { if (e.currentTarget.src !== p.img) e.currentTarget.src = p.img; }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  {hasVideo && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="w-14 h-14 rounded-full bg-gold text-black flex items-center justify-center">
                        <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-5 left-5">
                    <span className="text-[10px] uppercase tracking-widest text-gold">{p.cat}</span>
                    <p className="font-serif text-xl text-white">{p.title}</p>
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </div>
      </section>

      {moreVideos.length > 0 && (
        <section className="py-16 md:py-24 bg-[#111111] border-y border-white/10" data-testid="youtube-section">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">YTWC on YouTube</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-white mb-12">More on YouTube</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreVideos.map((v) => (
                <button
                  type="button"
                  key={v.videoId}
                  data-testid="youtube-video-card"
                  onClick={() => setActiveVideo({ videoUrl: v.url, title: v.title })}
                  className="group relative aspect-video overflow-hidden block w-full text-left"
                >
                  <img src={v.thumbnail} alt={v.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="w-14 h-14 rounded-full bg-gold text-black flex items-center justify-center">
                      <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                    </span>
                  </div>
                  <p className="absolute bottom-4 left-4 right-4 font-serif text-lg text-white">{v.title}</p>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-20" data-testid="portfolio-about">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-6">About Our Video and Photography Work</h2>
          <p className="text-white/70 text-lg leading-relaxed mb-4">
            Every project here was planned, shot and finished by the in-house YTWC team from our studio in Sector 77, Gurugram. The work spans corporate films and company profiles, ad films and TVCs, factory and industrial shoots in Manesar and Faridabad, corporate and founder photography, real estate shoots and drone cinematography across Delhi NCR.
          </p>
          <p className="text-white/70 text-lg leading-relaxed mb-4">
            Looking for something specific? See our{" "}
            <Link to="/services/corporate-film-production" className="text-gold hover:underline">corporate video production</Link>,{" "}
            <Link to="/services/ad-film-production" className="text-gold hover:underline">ad film</Link> and{" "}
            <Link to="/services/tvc-production" className="text-gold hover:underline">TVC production</Link> services, our{" "}
            <Link to="/services/industrial-photography-videography" className="text-gold hover:underline">factory video shoots</Link>, the{" "}
            <Link to="/services/founder-director-portfolio-shoot" className="text-gold hover:underline">founder photoshoot</Link> and{" "}
            <Link to="/services/corporate-photography" className="text-gold hover:underline">corporate photography</Link> packages,{" "}
            <Link to="/services/real-estate-photography-videography" className="text-gold hover:underline">real estate video production</Link>,{" "}
            <Link to="/services/training-explainer-videos" className="text-gold hover:underline">training and explainer videos</Link> and{" "}
            <Link to="/services/drone-photography-videography" className="text-gold hover:underline">drone photography</Link>.
          </p>
          <p className="text-white/70 text-lg leading-relaxed">
            Have a brief in mind? <Link to="/contact" className="text-gold hover:underline">Request a quote</Link> and we will reply within 24 hours, or see our <Link to="/pricing" className="text-gold hover:underline">pricing</Link> for starting points.
          </p>
        </div>
      </section>

      <CTABand prefix="portfolio-cta-" />

      {activeVideo && (
        <VideoModal
          videoUrl={activeVideo.videoUrl}
          title={activeVideo.title}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </>
  );
}
