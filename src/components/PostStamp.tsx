import type { BlogPost } from "@/data/posts";

interface PostStampProps {
  post: BlogPost;
  className?: string;
}

// "Dec 14, 2026" -> "Dec 2026"
const monthAndYear = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" });

const PostStamp = ({ post, className = "" }: PostStampProps) => {
  if (!post.stamp) return null;

  const date = post.stamp.date ?? monthAndYear(post.date);

  return (
    <div
      role="img"
      aria-label={`Postage stamp: ${post.stamp.place}, ${date}`}
      className={`pointer-events-none select-none drop-shadow-lg ${className}`}
    >
      <div className="postage-stamp p-2.5">
        <div className="relative flex h-full w-full flex-col items-center overflow-hidden border border-[hsl(16_50%_48%)] px-1 py-2 text-center text-[hsl(16_50%_42%)]">
          <span className="font-body text-[7px] font-semibold uppercase tracking-[0.18em]">
            The Quiet Journal
          </span>
          <svg viewBox="0 0 80 46" aria-hidden="true" className="my-auto w-full">
            <circle cx="57" cy="13" r="6" fill="currentColor" opacity="0.75" />
            <path d="M4 42 26 14l12 15 9-10 29 23z" fill="currentColor" opacity="0.25" />
            <path
              d="M4 42 26 14l12 15 9-10 29 23"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-heading text-sm font-bold uppercase leading-tight tracking-wide">
            {post.stamp.place}
          </span>
          <span className="mt-1 font-body text-[10px] font-semibold uppercase tracking-[0.16em]">
            {date}
          </span>
        </div>
      </div>
      {/* Postmark */}
      <svg
        viewBox="0 0 120 60"
        aria-hidden="true"
        className="absolute -left-9 top-1 w-28 -rotate-12 text-[hsl(20_10%_15%)] opacity-50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="30" cy="30" r="25" />
        <circle cx="30" cy="30" r="17" />
        <path d="M58 16q8-6 15 0t15 0 15 0 15 0M58 26q8-6 15 0t15 0 15 0 15 0M58 36q8-6 15 0t15 0 15 0 15 0M58 46q8-6 15 0t15 0 15 0 15 0" />
      </svg>
    </div>
  );
};

export default PostStamp;
