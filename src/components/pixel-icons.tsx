import { cn } from "@/lib/utils";

const svgProps = {
  shapeRendering: "crispEdges" as const,
  className: "w-6 h-6",
};

export const MushroomIcon = ({ className, ...props }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 16 16" {...svgProps} className={cn(svgProps.className, className)} {...props}>
    <path fill="#7c0a02" d="M4,10 h8 v2 h-1 v2 h-6 v-2 h-1 z" />
    <path fill="#e4000f" d="M3,6 h10 v4 h-1 v-1 h-1 v-1 H5 v1 H4 v1 H3 z" />
    <path fill="#fff" d="M5,7 h2 v2 H5 z M9,7 h2 v2 H9 z" />
  </svg>
);

export const FireFlowerIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" {...svgProps} className={cn(svgProps.className, className)}>
    <path fill="#228b22" d="M7,14 h2 v2 h-2 z M6,12 h4 v2 h-4 z" />
    <path fill="#ff8c00" d="M7,3 h2 v1 h-2 z M5,4 h1 v1 h-1 z M10,4 h1 v1 h-1 z M6,5 h4 v1 h-4 z" />
    <path fill="#ffd700" d="M7,6 h2 v1 h-2 z M5,7 h1 v1 h-1 z M10,7 h1 v1 h-1 z M4,8 h8 v2 h-8 z M6,10 h4 v2 h-4 z" />
    <path fill="#fff" d="M7,8 h1 v1 h-1 z M9,8 h-1 v1 h1 z" />
  </svg>
);

export const StarIcon = ({ className, ...props }: { className?: string; style?: React.CSSProperties }) => (
    <svg viewBox="0 0 16 16" {...svgProps} className={cn(svgProps.className, className)} {...props}>
      <path fill="#FFD700" d="M8,1L9.5,5H14L10.5,7.5L12,12L8,9.5L4,12L5.5,7.5L2,5H6.5L8,1Z" />
      <path fill="#000" d="M6,6 h1 v2 h-1 z M9,6 h1 v2 h-1 z" />
    </svg>
  );
