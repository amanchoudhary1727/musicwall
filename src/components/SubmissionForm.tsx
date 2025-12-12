import { useState } from 'react';
import { SubmissionType } from '@/types/submission';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Music, Youtube, Send } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const SubmissionForm = () => {
  const [type, setType] = useState<SubmissionType>('spotify');
  const [url, setUrl] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateUrl = (url: string, type: SubmissionType): boolean => {
    if (type === 'spotify') {
      return /^https:\/\/open\.spotify\.com\/track\/[a-zA-Z0-9]+/.test(url);
    } else {
      return /^(https:\/\/(www\.)?youtube\.com\/watch\?v=|https:\/\/youtu\.be\/)[a-zA-Z0-9_-]+/.test(url);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateUrl(url, type)) {
      toast({
        title: "Invalid URL",
        description: type === 'spotify' 
          ? "Please enter a valid Spotify track URL"
          : "Please enter a valid YouTube URL",
        variant: "destructive",
      });
      return;
    }

    if (note.length > 60) {
      toast({
        title: "Note too long",
        description: "Your note must be 60 characters or less.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const resp = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, url, note }),
      });

      if (!resp.ok) {
        const body = await resp.json().catch(() => ({}));
        throw new Error(body?.error || 'Failed to submit');
      }

      toast({
        title: "Submission received!",
        description: "Your recommendation will appear on the wall once approved.",
      });

      setUrl('');
      setNote('');
    } catch (err: any) {
      toast({
        title: 'Submission failed',
        description: err?.message || 'Could not submit recommendation',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
      {/* Type Toggle */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 p-1.5 bg-muted rounded-2xl">
        <button
          type="button"
          onClick={() => setType('spotify')}
          className={cn(
            "flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-xl font-medium transition-all duration-200",
            type === 'spotify'
              ? "bg-spotify text-primary-foreground shadow-md"
              : "text-muted-foreground hover:text-foreground hover:bg-background/50"
          )}
        >
          <Music className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">Spotify</span>
        </button>
        <button
          type="button"
          onClick={() => setType('youtube')}
          className={cn(
            "flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-xl font-medium transition-all duration-200",
            type === 'youtube'
              ? "bg-youtube text-primary-foreground shadow-md"
              : "text-muted-foreground hover:text-foreground hover:bg-background/50"
          )}
        >
          <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">YouTube</span>
        </button>
      </div>

      {/* URL Input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground">
          {type === 'spotify' ? 'Spotify Track URL' : 'YouTube Video URL'}
        </label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={
            type === 'spotify'
              ? 'https://open.spotify.com/track/...'
              : 'https://youtube.com/watch?v=...'
          }
          className="w-full px-4 py-3 sm:py-3.5 rounded-xl border border-border bg-background text-foreground text-sm sm:text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          required
        />
        <p className="text-xs text-muted-foreground">
          {type === 'spotify' 
            ? 'Paste a Spotify track link'
            : 'Paste a YouTube video link'
          }
        </p>
      </div>

      {/* Note Input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground">
          Short Note <span className="text-muted-foreground font-normal">(optional)</span>
        </label>
        <div className="relative">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value.slice(0, 60))}
            placeholder="Why do you love this song?"
            className="w-full px-4 py-3 sm:py-3.5 pr-14 rounded-xl border border-border bg-background text-foreground text-sm sm:text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-handwritten"
            maxLength={60}
          />
          <span className={cn(
            "absolute right-3 top-1/2 -translate-y-1/2 text-xs tabular-nums",
            note.length > 50 ? "text-primary" : "text-muted-foreground"
          )}>
            {note.length}/60
          </span>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="warm"
        className="w-full h-12 sm:h-14 rounded-2xl text-base sm:text-lg font-semibold"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Submitting...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
            Submit
          </span>
        )}
      </Button>

      {/* Info */}
      <p className="text-center text-xs sm:text-sm text-muted-foreground leading-relaxed">
        Your submission will be reviewed before appearing on the wall.
        All submissions are anonymous.
      </p>
    </form>
  );
};

export default SubmissionForm;
