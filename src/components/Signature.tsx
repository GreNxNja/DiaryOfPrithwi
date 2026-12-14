import { motion, useReducedMotion } from "framer-motion";

/** Letter-style sign-off: a closing line, then a name that writes itself when it scrolls into view. */
const Signature = ({ className = "" }: { className?: string }) => {
  const still = useReducedMotion();

  return (
    <motion.div
      initial={still ? "signed" : "blank"}
      whileInView="signed"
      viewport={{ once: true, amount: 0.6 }}
      className={className}
    >
      <p className="font-body text-lg leading-[1.8] text-foreground/85">
        Yours truly,
      </p>
      {/* Padding keeps the script's long strokes inside the reveal clip. */}
      <motion.p
        variants={{
          blank: { clipPath: "inset(0% 100% 0% 0%)" },
          signed: { clipPath: "inset(0% 0% 0% 0%)" },
        }}
        transition={{ duration: 1.6, ease: [0.45, 0.05, 0.35, 1] }}
        className="-ml-4 w-fit origin-left -rotate-3 whitespace-nowrap px-4 pb-4 pt-3 font-signature text-6xl leading-none text-foreground"
      >
        Prithwijit
      </motion.p>
    </motion.div>
  );
};

export default Signature;
