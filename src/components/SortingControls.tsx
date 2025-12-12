import { SortOption } from '@/types/submission';
import { cn } from '@/lib/utils';
import { Clock, Shuffle } from 'lucide-react';

interface SortingControlsProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const SortingControls = ({ currentSort, onSortChange }: SortingControlsProps) => {
  const options: { value: SortOption; label: string; icon: typeof Clock }[] = [
    { value: 'recent', label: 'Recent', icon: Clock },
    { value: 'random', label: 'Random', icon: Shuffle },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-muted rounded-xl">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => onSortChange(value)}
          className={cn(
            "flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200",
            currentSort === value
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
};

export default SortingControls;
