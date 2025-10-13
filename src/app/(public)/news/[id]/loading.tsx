// This is a React component that will be displayed instantly on navigation.
export default function Loading() {
  return (
    <article className="mx-auto max-w-3xl animate-pulse">
      {/* Back link placeholder */}
      <div className="mb-4 h-5 w-48 rounded-md bg-gray-300 dark:bg-gray-700"></div>

      {/* Title Placeholder */}
      <div className="h-10 rounded-md bg-gray-300 dark:bg-gray-700"></div>

      {/* Date Placeholder */}
      <div className="mt-2 h-5 w-32 rounded-md bg-gray-300 dark:bg-gray-700"></div>

      {/* Image Placeholder */}
      <div className="relative mt-6 aspect-video overflow-hidden rounded bg-gray-300 dark:bg-gray-700"></div>

      {/* Content Paragraphs Placeholder */}
      <div className="mt-6 space-y-3">
        <div className="h-4 rounded-md bg-gray-300 dark:bg-gray-700"></div>
        <div className="h-4 rounded-md bg-gray-300 dark:bg-gray-700"></div>
        <div className="h-4 w-5/6 rounded-md bg-gray-300 dark:bg-gray-700"></div>
        <div className="h-4 w-3/4 rounded-md bg-gray-300 dark:bg-gray-700"></div>
      </div>

      {/* YouTube Video Placeholder */}
      <div className="relative mt-6 aspect-video overflow-hidden rounded bg-gray-300 dark:bg-gray-700"></div>
    </article>
  );
}
