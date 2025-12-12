import { useState } from 'react';
import { Submission } from '@/types/submission';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface SpotifyCardProps {
  submission: Submission;
  index: number;
}

const SpotifyCard = ({ submission, index }: SpotifyCardProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Extract track ID from Spotify URL
  const getTrackId = (url: string) => {
    const match = url.match(/track\/([a-zA-Z0-9]+)/);
    return match ? match[1] : null;
  };

  const trackId = getTrackId(submission.url);
  const embedUrl = trackId 
    ? `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`
    : null;

  return (
    <div 
      className={cn(
        "music-card fade-in-up",
        `stagger-${(index % 5) + 1}`
      )}
    >
      {/* Spotify Embed - Larger */}
      <div className="relative h-[180px] bg-muted">
        {!isLoaded && (
          <div className="absolute inset-0 skeleton-shimmer" />
        )}
        {embedUrl && (
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={cn(
              "transition-opacity duration-300",
              isLoaded ? "opacity-100" : "opacity-0"
            )}
          />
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

export default SpotifyCard;
