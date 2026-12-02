/* eslint-disable react/prop-types */
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi2';
import usePublicAxios from '../../hooks/usePublicAxios';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Motion';
import Avatar from '../ui/Avatar';

const AUTOPLAY_MS = 7000;
const ease = [0.22, 1, 0.36, 1];

/** Large decorative quotation mark drawn as SVG so it scales crisply. */
const QuoteMark = ({ className = '' }) => (
    <svg viewBox="0 0 64 48" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M0 48V29.6C0 12.9 8.4 3 25.2 0l2.4 6.2C19 8.6 14.6 13.6 14 21.2h12V48H0Zm36.4 0V29.6C36.4 12.9 44.8 3 61.6 0L64 6.2c-8.6 2.4-13 7.4-13.6 15H62.4V48H36.4Z" />
    </svg>
);

const ArrowButton = ({ onClick, label, children }) => (
    <motion.button
        type="button"
        onClick={onClick}
        aria-label={label}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.94 }}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink-700 transition-colors duration-200 hover:border-brand-600 hover:bg-brand-600 hover:text-white dark:border-line-dark dark:bg-ink-900 dark:text-ink-100 dark:hover:border-brand-400 dark:hover:bg-brand-500"
    >
        {children}
    </motion.button>
);

const Testimonial = () => {
    const [reviews, setReviews] = useState([]);
    const [active, setActive] = useState(0);
    const [direction, setDirection] = useState(1);
    const [paused, setPaused] = useState(false);
    const publicAxios = usePublicAxios();
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        publicAxios.get('/review')
            .then(res => setReviews(Array.isArray(res.data) ? res.data : []))
            .catch(() => setReviews([]));
    }, [publicAxios]);

    const count = reviews.length;

    const go = useCallback((next, dir) => {
        if (!count) return;
        setDirection(dir);
        setActive((next + count) % count);
    }, [count]);

    const next = useCallback(() => go(active + 1, 1), [go, active]);
    const prev = useCallback(() => go(active - 1, -1), [go, active]);

    // Autoplay; restarts whenever the slide changes, stops while hovered/focused
    useEffect(() => {
        if (paused || reduceMotion || count < 2) return;
        const t = setTimeout(next, AUTOPLAY_MS);
        return () => clearTimeout(t);
    }, [active, paused, reduceMotion, count, next]);

    // Nothing to show if the reviews could not be loaded
    if (!count) return null;

    const review = reviews[active];
    const offset = reduceMotion ? 0 : 40;

    const onKeyDown = (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    };

    return (
        <Section className="relative isolate overflow-hidden">
            {/* Soft brand glow behind the section */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-700/20"
            />

            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                {/* ---------- Left: heading, social proof, controls ---------- */}
                <Reveal>
                    <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:border-brand-800 dark:bg-brand-900/40 dark:text-brand-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-600 dark:bg-brand-300" />
                        Testimonials
                    </span>
                    <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl lg:text-[2.75rem]">
                        Loved by the teams who run on it every day
                    </h2>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-500 dark:text-ink-300">
                        HR managers, team leads and engineers share how the platform changed the way they work.
                    </p>

                    {/* Avatar stack */}
                    <div className="mt-8 flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {reviews.slice(0, 5).map((r, i) => (
                                <Avatar
                                    key={r._id || r.id || i}
                                    src={r.image}
                                    name={r.name}
                                    className="h-10 w-10 text-xs ring-[3px] ring-paper dark:ring-ink-950"
                                />
                            ))}
                        </div>
                        <p className="text-sm leading-snug text-ink-500 dark:text-ink-300">
                            <span className="block font-semibold text-ink-800 dark:text-white">{count}+ happy teams</span>
                            sharing their experience
                        </p>
                    </div>

                    {/* Controls (desktop) */}
                    {count > 1 && (
                        <div className="mt-10 hidden items-center gap-3 lg:flex">
                            <ArrowButton onClick={prev} label="Previous testimonial"><HiArrowLeft className="h-5 w-5" /></ArrowButton>
                            <ArrowButton onClick={next} label="Next testimonial"><HiArrowRight className="h-5 w-5" /></ArrowButton>
                            <span className="num ml-3 text-sm font-medium text-ink-400">
                                <span className="text-ink-800 dark:text-white">{String(active + 1).padStart(2, '0')}</span>
                                {' / '}{String(count).padStart(2, '0')}
                            </span>
                        </div>
                    )}
                </Reveal>

                {/* ---------- Right: spotlight card ---------- */}
                <Reveal delay={0.12}>
                    <div
                        role="region"
                        aria-roledescription="carousel"
                        aria-label="Customer testimonials"
                        tabIndex={0}
                        onKeyDown={onKeyDown}
                        onMouseEnter={() => setPaused(true)}
                        onMouseLeave={() => setPaused(false)}
                        onFocus={() => setPaused(true)}
                        onBlur={() => setPaused(false)}
                        className="group relative"
                    >
                        {/* Stacked "paper" layers behind the card for depth */}
                        <div aria-hidden="true" className="absolute inset-x-6 -bottom-3 top-3 rounded-3xl border border-line bg-white/70 dark:border-line-dark dark:bg-ink-900/60" />
                        <div aria-hidden="true" className="absolute inset-x-12 -bottom-6 top-6 rounded-3xl border border-line bg-white/40 dark:border-line-dark dark:bg-ink-900/30" />

                        <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-[0_30px_60px_-30px_rgba(23,33,58,0.35)] transition-shadow duration-500 group-hover:shadow-[0_40px_80px_-30px_rgba(52,69,196,0.35)] dark:border-line-dark dark:bg-ink-900 sm:p-10 md:p-12">
                            {/* Accent gradient strip */}
                            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600 via-brand-400 to-amber-500" />
                            <QuoteMark className="absolute right-8 top-8 h-16 w-16 text-brand-100 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 dark:text-brand-900/70 md:h-20 md:w-20" />

                            <div className="relative min-h-[260px] sm:min-h-[230px]" aria-live={paused ? 'polite' : 'off'}>
                                <AnimatePresence mode="wait" custom={direction} initial={false}>
                                    <motion.figure
                                        key={review._id || review.id || active}
                                        custom={direction}
                                        initial={{ opacity: 0, x: direction * offset, filter: reduceMotion ? 'none' : 'blur(6px)' }}
                                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                        exit={{ opacity: 0, x: -direction * offset, filter: reduceMotion ? 'none' : 'blur(6px)' }}
                                        transition={{ duration: 0.5, ease }}
                                        aria-roledescription="slide"
                                        aria-label={`${active + 1} of ${count}`}
                                        className="flex h-full flex-col"
                                    >
                                        <blockquote className="pr-10 font-display text-xl font-medium leading-relaxed text-ink-800 dark:text-white md:pr-16 md:text-2xl md:leading-relaxed">
                                            “{review.comment}”
                                        </blockquote>

                                        <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6 dark:border-line-dark">
                                            <span className="rounded-full bg-gradient-to-br from-brand-500 to-amber-500 p-[2px]">
                                                <Avatar
                                                    src={review.image}
                                                    name={review.name}
                                                    className="h-14 w-14 text-base ring-2 ring-white dark:ring-ink-900"
                                                />
                                            </span>
                                            <div>
                                                <p className="font-display text-lg font-semibold text-ink-800 dark:text-white">{review.name}</p>
                                                {review.position && (
                                                    <p className="text-sm text-ink-500 dark:text-ink-300">{review.position}</p>
                                                )}
                                            </div>
                                        </figcaption>
                                    </motion.figure>
                                </AnimatePresence>
                            </div>

                            {/* Reviewer picker with autoplay progress */}
                            {count > 1 && (
                                <div className="mt-8 flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                                        {reviews.map((r, i) => {
                                            const isActive = i === active;
                                            return (
                                                <button
                                                    key={r._id || r.id || i}
                                                    type="button"
                                                    role="tab"
                                                    aria-selected={isActive}
                                                    aria-label={`Show testimonial from ${r.name}`}
                                                    onClick={() => go(i, i > active ? 1 : -1)}
                                                    className="relative h-1.5 overflow-hidden rounded-full bg-ink-100 transition-all duration-500 hover:bg-ink-200 dark:bg-ink-700 dark:hover:bg-ink-600"
                                                    style={{ width: isActive ? 48 : 16 }}
                                                >
                                                    {isActive && (
                                                        <motion.span
                                                            key={`${active}-${paused}`}
                                                            className="absolute inset-y-0 left-0 rounded-full bg-brand-600 dark:bg-brand-300"
                                                            initial={{ width: reduceMotion || paused ? '100%' : '0%' }}
                                                            animate={{ width: '100%' }}
                                                            transition={{ duration: reduceMotion || paused ? 0 : AUTOPLAY_MS / 1000, ease: 'linear' }}
                                                        />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Controls (mobile / tablet) */}
                                    <div className="flex items-center gap-2 lg:hidden">
                                        <ArrowButton onClick={prev} label="Previous testimonial"><HiArrowLeft className="h-4 w-4" /></ArrowButton>
                                        <ArrowButton onClick={next} label="Next testimonial"><HiArrowRight className="h-4 w-4" /></ArrowButton>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Reveal>
            </div>
        </Section>
    );
};

export default Testimonial;
