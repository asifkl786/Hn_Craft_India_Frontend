import SectionHeading from './SectionHeading';

const videos = [
  { src: '/videos/vedio1.mp4', title: 'Machine in Action' },
  { src: '/videos/vedio2.mp4', title: 'Production Process' },
  { src: '/videos/vedio3.mp4', title: 'On-Site Working' },
  { src: '/videos/vedio5.mp4', title: 'Finished Bricks' },
];

export default function VideoShowcase({ subtitle = 'Watch Them Work', title = 'Our Machines in Action' }) {
  return (
    <div>
      <SectionHeading subtitle={subtitle} title={title} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {videos.map((video) => (
          <div
            key={video.src}
            className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-lg group"
          >
            <video
              src={video.src}
              className="w-full aspect-video object-cover"
              controls
              playsInline
              preload="metadata"
            >
              Your browser does not support the video tag.
            </video>
            <span className="absolute top-3 left-3 bg-black/60 text-white text-xs font-semibold px-3 py-1.5 rounded-full pointer-events-none group-hover:bg-brick-700 transition-colors duration-300">
              {video.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
