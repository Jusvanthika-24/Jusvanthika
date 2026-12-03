import { motion, useReducedMotion } from 'framer-motion';

interface EditorialPortraitFrameProps {
  portraitUrl: string | null;
  alt: string;
}

export function EditorialPortraitFrame({
  portraitUrl,
  alt,
}: EditorialPortraitFrameProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[390px] lg:max-w-[420px]"
    >
      <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-theme-ink/15 bg-theme-elevated shadow-editorial">
        {portraitUrl && (
          <img
            src={portraitUrl}
            alt={alt}
            className="absolute inset-0 block h-full w-full scale-[1.04] object-cover object-[50%_45%]"
          />
        )}
      </figure>
    </motion.div>
  );
}
