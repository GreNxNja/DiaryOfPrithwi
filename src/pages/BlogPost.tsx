import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { allPosts } from "@/data/posts";
import BlogHeader from "@/components/BlogHeader";
import BlogFooter from "@/components/BlogFooter";
import LocationMap from "@/components/LocationMap";
import ReadingProgress from "@/components/ReadingProgress";
import Polaroid from "@/components/Polaroid";
import PostStamp from "@/components/PostStamp";
import TripScorecard from "@/components/TripScorecard";

const fallbackAuthorNotes = [
  "— written somewhere with bad signal.",
  "— written between two cups of chai.",
  "— still editing this in my head.",
];

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = allPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <div className="container py-20 text-center">
          <h1 className="font-heading text-4xl font-bold text-foreground mb-4">Post not found</h1>
          <Link to="/" className="font-body text-primary hover:underline">
            ← Back to all stories
          </Link>
        </div>
        <BlogFooter />
      </div>
    );
  }

  const authorNote =
    post.authorNote ??
    fallbackAuthorNotes[post.slug.length % fallbackAuthorNotes.length];

  return (
    <div className="min-h-screen bg-background">
      <ReadingProgress />
      <BlogHeader />
      <article className="w-full px-6 md:px-12 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all stories
          </Link>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-10 md:gap-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-1/3 md:shrink-0"
          >
            <div className="md:sticky md:top-20">
              <div className="relative mb-6">
                <div className="aspect-[4/5] rounded-lg overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    width={800}
                    height={1000}
                  />
                </div>
                <PostStamp post={post} className="absolute -top-4 right-3 rotate-6" />
              </div>
              {post.imageCredit && (
                <a
                  href={post.imageCredit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-mt-4 mb-6 block font-body text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {post.imageCredit.text}
                </a>
              )}
              {post.locations && <LocationMap locations={post.locations} />}
            </div>
          </motion.div>

          <div className="md:w-2/3 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4 block">
                {post.category}
              </span>
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground leading-[1.1] mb-4">
                {post.title}
              </h1>
              <p className="font-body text-sm text-muted-foreground mb-8">
                {post.date} · {post.readTime}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              // On wide screens the text leaves a real margin for the notes to sit in.
              className={`prose-blog ${post.marginNotes ? "xl:pr-56" : ""}`}
            >
              {post.content.split("\n\n").map((paragraph, i) => {
                const note = post.marginNotes?.find((n) => paragraph.includes(n.on));
                const photo = post.photos?.find((p) => paragraph.includes(p.after));

                return (
                  <div key={i} className="relative mb-6">
                    <p className="font-reading text-[1.1rem] leading-[1.85] text-foreground/85">
                      {paragraph}
                    </p>
                    {note && (
                      <p
                        role="note"
                        className="ml-auto mt-2 w-fit max-w-[16rem] -rotate-2 text-right font-hand text-sm leading-7 text-primary xl:absolute xl:left-full xl:top-0 xl:ml-8 xl:mt-0 xl:w-44 xl:text-left"
                      >
                        {note.text}
                      </p>
                    )}
                    {photo && (
                      <Polaroid
                        src={photo.src}
                        alt={photo.alt}
                        caption={photo.caption}
                        width={photo.width}
                        height={photo.height}
                        taped
                        className={`mx-auto my-12 ${i % 2 ? "-rotate-2" : "rotate-2"} ${
                          photo.width > photo.height ? "w-full max-w-md" : "w-64 sm:w-72"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </motion.div>

            {post.scorecard && <TripScorecard rows={post.scorecard} />}

            <p className="font-body text-sm text-muted-foreground italic mt-2">
              {authorNote}
            </p>
          </div>
        </div>
      </article>
      <BlogFooter />
    </div>
  );
};

export default BlogPost;
