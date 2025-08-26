import Link from "next/link";
import Image from "next/image";
import { getNews, getVideos } from "@/lib/firestore";
import NewsCard from "@/components/news/NewsCard";
import type { News } from "@/types/news";
import type { Video } from "@/types/video";
import Spacer from "@/components/ui/Spacer";
import { motion } from "framer-motion";
import Hero from "@/components/layout/Hero";

export const revalidate = 3600;

export default async function HomePage() {
  const [{ items: newsItems }, { items: videoItems }] = await Promise.all([
    getNews(7),
    getVideos(1),
  ]);

  const heroNews: News | undefined = newsItems?.[0];
  const trendingNews: News[] = (newsItems ?? []).slice(1, 7);
  const latestVideo: Video | undefined = videoItems?.[0];

  return (
    <div className="space-y-12">
      {/* ===== HERO (intro text, full width dark) ===== */}
      <Hero />
      {/* ===== HERO NEWS ===== */}
      {heroNews && (
        <section>
          <div className="mx-auto grid md:w-[70%] shadow-md p-4 lg:p-12 items-start gap-6 px-4 md:grid-cols-[1.2fr,1fr]">
            <div className="relative overflow-hidden rounded-lg">
              <Link
                href={`/news/${heroNews.id}`}
                className="block text-3xl text-blue-700 md:text-5xl font-bold leading-snug hover:text-blue-500"
              >
                {heroNews.title}
              </Link>
              <Spacer size={"lg"} />
              <div className="relative aspect-video">
                <Image
                  src={`https://i.ytimg.com/vi/${heroNews.youtubeId}/maxresdefault.jpg`}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 60vw, 100vw"
                  priority
                />
              </div>
            </div>

            <div className="space-y-3">
              {/* <p className="text-xl text-neutral-600">
                {new Date(heroNews.publishedAt).toLocaleDateString()}
              </p> */}
              <p className="text-bold-700 text-2xl">
                {heroNews.description?.[1] ?? ""}
              </p>
              <div className="flex justify-center">
                <Link
                  href={`/news/${heroNews.id}`}
                  className="inline-flex items-center rounded bg-blue-500 px-8 py-4 text-white hover:opacity-60"
                >
                  पढ्नुहोस्
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
      <Spacer size={"sm"} />
      {/* ===== TRENDING ===== */}
      {trendingNews.length > 0 && (
        <section>
          <div className="mx-auto w-[90%] px-4">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl text-blue-500 sm:text-4xl lg:text-5xl font-semibold md:mb-10">
                ट्रेन्डिङ समाचार
              </h3>
              <Link
                href="/news"
                className="text-sm lg:text-xl text-blue-600 hover:underline"
              >
                थप पढ्नुहोस्
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trendingNews.map((n) => (
                <li key={n.id}>
                  <NewsCard item={n} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <Spacer size={"md"} />
      {/* ===== ABOUT ===== */}
      <section>
        <div className="flex flex-col md:flex-row justify-center bg-blue-300 lg:bg-white items-center mx-auto md:w-[90%] px-4 h-150 border-8">
          {/* Image on the left (hidden on small screens) */}
          <div className="hidden md:flex w-1/2 justify-center items-center p-4">
            <img
              src="/about-video.jpg" // replace with your image path
              alt="About Falano News"
              className="rounded-lg shadow-lg object-cover max-h-96"
            />
          </div>

          {/* Text content on the right */}
          <div className="flex flex-col w-full md:w-1/2 items-start gap-3">
            <div className="text-3xl mt-1 max-w-2xl font-semibold">
              <p>
                हामी को हौं, कसरी रिपोर्ट गर्छौं, र केले हाम्रा साप्ताहिक
                समाचारहरूलाई निर्देशित गर्छ भन्ने जान्नुहोस्।
                <br />
                <Link
                  href="/about"
                  className="inline-flex items-center rounded border px-4 py-2 text-xl font-medium hover:bg-blue-500 mt-4"
                >
                  हाम्रो बारेमा पढ्नुहोस्
                </Link>
              </p>
              <br />
            </div>
          </div>
        </div>
      </section>
      <Spacer size={"sm"} />
      {/* ===== LATEST VIDEO ===== */}
      {latestVideo && (
        <section>
          <h3 className="text-2xl text-blue-500 sm:text-4xl lg:text-5xl font-semibold md:mb-10 text-center">
            ट्रेन्डिङ भिडियो
          </h3>
          <Spacer size={"sm"} />
          <div className="mx-auto lg:w-[80%] px-4">
            <Link
              href={`/videos/${latestVideo.id}`}
              className="relative block overflow-hidden rounded-lg group"
            >
              {/* Thumbnail */}
              <Image
                src={`https://i.ytimg.com/vi/${latestVideo.youtubeId}/maxresdefault.jpg`}
                alt={latestVideo.title}
                width={1280}
                height={720}
                className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                priority
              />

              {/* Overlay gradient */}
              <div className="lg:absolute inset-0 bg-gradient-to-t from-black/10 via-black/50 to-transparent" />

              {/* Content overlay */}
              <div className="lg:absolute bottom-0 left-0 right-0 p-6 text-white bg-blue-500">
                <h4 className="mb-3 text-3xl font-bold">{latestVideo.title}</h4>
                <button className="inline-flex items-center rounded bg-white px-4 py-2 text-lg font-semibold text-black transition hover:bg-gray-200">
                  ▶हेर्नुहोस्
                </button>
              </div>
            </Link>
          </div>
        </section>
      )}
      <Spacer size={"lg"} />
      {!heroNews && (
        <p className="mx-auto w-[80%] px-4 text-sm text-neutral-600">
          केही भेटिएन!!
        </p>
      )}
    </div>
  );
}
