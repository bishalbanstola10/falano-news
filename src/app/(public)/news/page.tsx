import NewsList from "@/components/news/NewsList";

export const revalidate = 3600;

export default function NewsPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold w-fit mx-auto">समाचार</h1>
      <NewsList pageSize={6} />
    </>
  );
}
