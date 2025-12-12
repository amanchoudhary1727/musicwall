import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Music, Youtube, Send, Heart, Sparkles } from 'lucide-react';
import Navigation from '@/components/Navigation';

const Index = () => {
  return (
    <div className="min-h-screen hero-gradient">
      <Navigation />
      
      <main className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Hero Section */}
          <div className="text-center space-y-6 sm:space-y-8 fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              A personal space for entertainment.
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              A Shared Feeling
              <br />
              <span className="text-primary">Of Taste</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
              This is where I collect and showcase songs, videos, and other media recommended by friends and family.
              Explore the wall, discover favorites, and contribute your own cherished entertainment moments.
            </p>

            {/* Decorative Element */}
            <div className="flex items-center justify-center gap-3 text-muted-foreground/50">
              <div className="w-8 sm:w-12 h-px bg-border" />
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary/50 animate-float" />
              <div className="w-8 sm:w-12 h-px bg-border" />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto fade-in-up stagger-2">
            <Link to="/spotify" className="block">
              <Button
                variant="spotify"
                className="w-full flex-col h-auto py-5 sm:py-6 gap-1.5 sm:gap-2 rounded-2xl text-base sm:text-lg"
              >
                <Music className="w-6 h-6 sm:w-8 sm:h-8" />
                <span className="font-semibold">Spotify Wall</span>
                <span className="text-xs opacity-75 font-normal">Discover music tracks</span>
              </Button>
            </Link>

            <Link to="/youtube" className="block">
              <Button
                variant="youtube"
                className="w-full flex-col h-auto py-5 sm:py-6 gap-1.5 sm:gap-2 rounded-2xl text-base sm:text-lg"
              >
                <Youtube className="w-6 h-6 sm:w-8 sm:h-8" />
                <span className="font-semibold">YouTube Wall</span>
                <span className="text-xs opacity-75 font-normal">Watch videos</span>
              </Button>
            </Link>

            <Link to="/submit" className="block">
              <Button
                variant="warm"
                className="w-full flex-col h-auto py-5 sm:py-6 gap-1.5 sm:gap-2 rounded-2xl text-base sm:text-lg"
              >
                <Send className="w-6 h-6 sm:w-8 sm:h-8" />
                <span className="font-semibold">Submit</span>
                <span className="text-xs opacity-75 font-normal">Share a favorite song or video</span>
              </Button>
            </Link>
          </div>

          {/* Video Frame */}
          <div className="mt-10 sm:mt-12 flex justify-center fade-in-up stagger-3">
            <div className="w-full max-w-3xl rounded-2xl overflow-hidden border border-border bg-black shadow-lg">
              <video
                className="w-full h-auto"
                autoPlay
                loop
                muted
              >
                <source src="/videos/sensational.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Features */}
          <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 fade-in-up stagger-3">
            <div className="text-center space-y-2 sm:space-y-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground">Anonymous</h3>
              <p className="text-sm text-muted-foreground px-4 sm:px-0">
                Share songs or videos without revealing your identity. Let your taste speak for itself.
              </p>
            </div>

            <div className="text-center space-y-2 sm:space-y-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-foreground">Personal Notes</h3>
              <p className="text-sm text-muted-foreground px-4 sm:px-0">
                Add a short note about why a song or video is meaningful to you.
              </p>
            </div>

            <div className="text-center space-y-2 sm:space-y-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto">
                <Music className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-foreground">Curated</h3>
              <p className="text-sm text-muted-foreground px-4 sm:px-0">
                Every submission is reviewed to keep the wall meaningful and entertaining.
              </p>
            </div>
          </div>

          {/* Quote */}
          <div className="mt-16 sm:mt-20 text-center fade-in-up stagger-4 px-4">
            <blockquote className="font-handwritten text-xl sm:text-2xl md:text-3xl text-handwritten max-w-xl mx-auto">
              "Bruh."
            </blockquote>
            <cite className="block mt-2 sm:mt-3 text-sm text-muted-foreground">— Unknown</cite>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 sm:py-8 border-t border-border/50">
        <p className="text-center text-xs sm:text-sm text-muted-foreground">
          Made with <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline text-primary" /> for entertainment lovers
        </p>
      </footer>
    </div>
  );
};

export default Index;
