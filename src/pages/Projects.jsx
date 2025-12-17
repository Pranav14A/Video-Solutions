import videos from "../data/videos";
import VideoCard from "../components/VideoCard";

export default function Projects() {
  return (
    <div className="min-h-screen bg-dark text-white font-poppins pt-24 px-6">
      <h1 className="text-4xl font-bold text-burn mb-6">My Work</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map(video => (
          <VideoCard key={video.id} {...video} />
        ))}
      </div>
    </div>
  );
}
