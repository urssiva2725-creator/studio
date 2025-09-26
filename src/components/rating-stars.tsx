import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type RatingStarsProps = {
  rating: number;
  maxRating?: number;
  className?: string;
  starClassName?: string;
};

export function RatingStars({
  rating,
  maxRating = 5,
  className,
  starClassName,
}: RatingStarsProps) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {[...Array(maxRating)].map((_, index) => (
        <Star
          key={index}
          className={cn(
            "h-4 w-4",
            rating > index
              ? "text-accent fill-accent"
              : "text-muted-foreground/50",
            starClassName
          )}
        />
      ))}
    </div>
  );
}
