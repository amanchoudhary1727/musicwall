import { useState } from 'react';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LikeButtonProps {
  initialLikes: number;
  onLike?: () => void;
}

const LikeButton = ({ initialLikes, onLike }: LikeButtonProps) => {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [animating, setAnimating] = useState(false);

  const handleLike = () => {
    if (!liked) {
      setLikes(prev => prev + 1);
      setLiked(true);
      setAnimating(true);
      setTimeout(() => setAnimating(false), 300);
      onLike?.();
    }
  };

  return (
    <button
      onClick={handleLike}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
        liked
          ? "bg-primary/10 text-primary"
          : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
      )}
    >
      <Heart
        className={cn(
          "w-4 h-4 transition-all duration-200",
          liked && "fill-primary",
          animating && "like-pulse"
        )}
      />
      <span>{likes}</span>
    </button>
  );
};

export default LikeButton;
