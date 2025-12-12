import { useState } from 'react';
import { Submission } from '@/types/submission';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Play } from 'lucide-react';

interface YouTubeCardProps {
  submission: Submission;
  index: number;
}

const YouTubeCard = ({ submission, index }: YouTubeCardProps) => {
  const [showEmbed, setShowEmbed] = useState(false);

  // Extract video ID from YouTube URL
  const getVideoId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  };

  const videoId = getVideoId(submission.url);
  const thumbnailUrl = videoId 
    ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
    : submission.thumbnail;
  const embedUrl = videoId 
    ? `https://www.youtube.com/embed/${videoId}?autoplay=1`
    : null;

  return (
    <div 
      className={cn(
        "music-card fade-in-up",
        `stagger-${(index % 5) + 1}`
      )}
    >
      {/* Thumbnail / Embed - Larger */}
      <div className="relative aspect-[16/10] bg-muted overflow-hidden">
        {!showEmbed ? (
          <button
            onClick={() => setShowEmbed(true)}
            className="group relative w-full h-full"
          >
            <img
              src={thumbnailUrl}
              alt="Video thumbnail"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target.src.includes('maxresdefault')) {
                  target.src = target.src.replace('maxresdefault', 'mqdefault');
                }
              }}
            />
            <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-youtube flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-primary-foreground fill-primary-foreground ml-0.5" />
              </div>
            </div>
          </button>
        ) : (
          embedUrl && (
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0"
            />
          )
        )}
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        <p className="text-xs text-muted-foreground">
          {format(new Date(submission.createdAt), 'MMM d, yyyy')}
        </p>

        {submission.note && (
          <p className="font-handwritten text-sm text-handwritten">
            "{submission.note}"
          </p>
        )}
      </div>
    </div>
  );
};

export default YouTubeCard;
