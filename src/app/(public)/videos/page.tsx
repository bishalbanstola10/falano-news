import VideoList from "@/components/videos/VideoList";

export const revalidate = 3600;

export default function VideosPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold w-fit mx-auto">भिडियो</h1>
      <VideoList pageSize={6} />
    </>
  );
}
