import { useState, useEffect, useRef, useCallback } from 'react';
import { SortOption, Submission } from '@/types/submission';
import Navigation from '@/components/Navigation';
import SpotifyCard from '@/components/SpotifyCard';
import SkeletonCard from '@/components/SkeletonCard';
import SortingControls from '@/components/SortingControls';
import { Music } from 'lucide-react';

const SpotifyWall = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [sortOption, setSortOption] = useState<SortOption>('recent');
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const PAGE_LIMIT = 4;

  const loadInitialData = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({ type: 'spotify', sort: sortOption, limit: String(PAGE_LIMIT), offset: '0' });
      const resp = await fetch(`/api/submissions?${params.toString()}`);
      if (!resp.ok) throw new Error('Failed to load submissions');
      const data: Submission[] = await resp.json();

      setSubmissions(data);
      // If server returned less than page size, no more
      setHasMore(data.length >= PAGE_LIMIT && sortOption === 'recent');
    } catch (err) {
      console.error(err);
      setSubmissions([]);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [sortOption]);

  const loadMoreData = useCallback(async () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    try {
      const offset = submissions.length;
      const params = new URLSearchParams({ type: 'spotify', sort: sortOption, limit: String(PAGE_LIMIT), offset: String(offset) });
      const resp = await fetch(`/api/submissions?${params.toString()}`);
      if (!resp.ok) throw new Error('Failed to load more');
      const data: Submission[] = await resp.json();

      if (!data || data.length === 0) {
        setHasMore(false);
      } else {
        setSubmissions(prev => [...prev, ...data]);
        setHasMore(data.length >= PAGE_LIMIT);
      }
    } catch (err) {
      console.error(err);
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  }, [submissions.length, sortOption, loadingMore, hasMore]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  useEffect(() => {
    if (loading) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore) {
          loadMoreData();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [loading, hasMore, loadingMore, loadMoreData]);

  const handleSortChange = (sort: SortOption) => {
    setSortOption(sort);
    setSubmissions([]);
    setHasMore(true);
  };

  return (
    <div className="min-h-screen hero-gradient">
      <Navigation />
      
      <main className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-3 sm:px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12 fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-spotify/10 text-spotify text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              <Music className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Spotify Wall
            </div>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Tracks That Move Us
            </h1>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto px-2">
              A collection of songs submitted anonymously by music lovers like you.
            </p>
          </div>

          {/* Sorting Controls */}
          <div className="flex justify-center mb-6 sm:mb-8 fade-in-up stagger-1">
            <SortingControls currentSort={sortOption} onSortChange={handleSortChange} />
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : submissions.length === 0 ? (
            <div className="text-center py-16 sm:py-20">
              <Music className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-sm sm:text-base text-muted-foreground">No tracks yet. Be the first to submit!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {submissions.map((submission, index) => (
                <SpotifyCard 
                  key={submission.id} 
                  submission={submission} 
                  index={index}
                />
              ))}
            </div>
          )}

          {/* Load More Trigger */}
          {hasMore && !loading && (
            <div ref={loadMoreRef} className="mt-6 sm:mt-8">
              {loadingMore && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {[...Array(3)].map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* End of list */}
          {!hasMore && submissions.length > 0 && (
            <p className="text-center mt-10 sm:mt-12 text-muted-foreground font-handwritten text-lg sm:text-xl">
              You've seen all the tracks!
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default SpotifyWall;
