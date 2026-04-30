interface VideoPlayerProps {
  src: string;
  title: string;
}

export default function VideoPlayer({ src, title }: VideoPlayerProps) {
  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md bg-black">
      <video
        src={src}
        title={title}
        controls
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-contain"
      />
    </div>
  );
}
