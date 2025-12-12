import Navigation from '@/components/Navigation';
import SubmissionForm from '@/components/SubmissionForm';
import { Heart, Send } from 'lucide-react';

const Submit = () => {
  return (
    <div className="min-h-screen hero-gradient">
      <Navigation />
      
      <main className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4">
        <div className="container mx-auto max-w-lg">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-10 fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Submit a Recommendation
            </div>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Share Your Taste
            </h1>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base text-muted-foreground px-2">
              Found a song or video that deserves a spot on the wall? 
              Submit it anonymously below.
            </p>
          </div>

          {/* Form Card */}
          <div className="music-card p-5 sm:p-6 md:p-8 fade-in-up stagger-1">
            <SubmissionForm />
          </div>

          {/* Footer Note */}
          <div className="mt-8 sm:mt-10 text-center fade-in-up stagger-2">
            <div className="inline-flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
              <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
              <span>Thank you for contributing to this musical journey</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Submit;
