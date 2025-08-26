import Image from "next/image";
import Link from "next/link";
import { getNewsById } from "@/lib/firestore";
import Spacer from "@/components/ui/Spacer";

export const revalidate = false; // SSG: build once, never revalidate

type Props = { params: { id: string } };

export default async function NewsDetailPage({ params }: Props) {
  const article = await getNewsById(params.id);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <p className="mt-2">
          <Link href="/news" className="underline">
            Back to News
          </Link>
        </p>
      </div>
    );
  }

  const date = new Date(article.publishedAt).toLocaleDateString();

  return (
    <>
      <article className="mx-auto max-w-3xl">
        <nav className="mb-4 text-sm text-muted-foreground">
          <Link href="/news" className="hover:underline">
            ← समाचारमा फर्किनुहोस्
          </Link>
        </nav>

        <h1 className="text-3xl font-bold leading-tight">{article.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{date}</p>

        <div className="relative mt-6 aspect-video overflow-hidden rounded">
          <Image
            src={`https://i.ytimg.com/vi/${article.youtubeId}/maxresdefault.jpg`}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 900px, 100vw"
            priority
          />
        </div>

        <div className="prose prose-neutral mt-6 dark:prose-invert">
          {article.description?.map((para, i) => (
            <div>
              <p className="text-xl" key={i}>
                {para}
              </p>
              <br />
            </div>
          ))}
        </div>
        <div className="relative mt-6 aspect-video overflow-hidden rounded">
          <iframe
            src={`https://www.youtube.com/embed/${article.youtubeId}`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </article>
      <Spacer size={"lg"} />
    </>
  );
}
