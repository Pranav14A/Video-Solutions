import { ExternalLink } from "lucide-react";

export default function VideoCard({ title, url }) {
  return (
    <div className="bg-card rounded-xl p-4 shadow-md hover:scale-[1.02] transition border border-burn/20">
      <iframe
        className="rounded-lg w-full aspect-video"
        src={url}
        allowFullScreen
      ></iframe>

      <div className="flex items-center justify-between mt-3">
        <h2 className="text-white font-semibold">{title}</h2>
        <ExternalLink className="text-burn" />
      </div>
    </div>
  );
}
