/*! Search · Motion version · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
'use client';
// npm i motion  ·  motion.dev, React 18+
import { forwardRef, type ComponentProps, type ComponentRef } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import FortnightSearch from './FortnightSearch';

type MotionProps = Pick<
  HTMLMotionProps<'div'>,
  'initial' | 'animate' | 'exit' | 'whileInView' | 'whileHover' | 'whileTap' | 'viewport' | 'transition' | 'variants' | 'custom' | 'layout' | 'layoutId' | 'onAnimationStart' | 'onAnimationComplete'
>;

export type FortnightSearchMotionProps = ComponentProps<typeof FortnightSearch> & MotionProps & { /** Class for the motion.div around it. */ motionClassName?: string };

/**
 * FortnightSearch inside a motion.div: animate it in, out (inside AnimatePresence) and on scroll with Motion props.
 * The motion inside FortnightSearch still runs on its own engine; the ref gives you its API.
 * Wrap your app in <MotionConfig reducedMotion="user"> so Motion respects reduced motion as well.
 *
 *   <FortnightSearchMotion
 *     initial={{ opacity: 0, y: 32 }}
 *     whileInView={{ opacity: 1, y: 0 }}
 *     viewport={{ once: true, amount: 0.3 }}
 *     transition={{ type: 'spring', bounce: 0, duration: 0.7 }}
 *   />
 */
export const FortnightSearchMotion = forwardRef<ComponentRef<typeof FortnightSearch>, FortnightSearchMotionProps>(function FortnightSearchMotion(
  { initial, animate, exit, whileInView, whileHover, whileTap, viewport, transition, variants, custom, layout, layoutId, onAnimationStart, onAnimationComplete, motionClassName, ...props },
  ref,
) {
  return (
    <motion.div
      className={motionClassName}
      initial={initial}
      animate={animate}
      exit={exit}
      whileInView={whileInView}
      whileHover={whileHover}
      whileTap={whileTap}
      viewport={viewport}
      transition={transition}
      variants={variants}
      custom={custom}
      layout={layout}
      layoutId={layoutId}
      onAnimationStart={onAnimationStart}
      onAnimationComplete={onAnimationComplete}
    >
      <FortnightSearch ref={ref} {...props} />
    </motion.div>
  );
});

export default FortnightSearchMotion;
