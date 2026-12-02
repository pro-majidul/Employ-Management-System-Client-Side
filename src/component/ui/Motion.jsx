/* eslint-disable react/prop-types */
import { motion } from "motion/react";

// One easing curve for the whole site: quick start, soft landing
const ease = [0.22, 1, 0.36, 1];

/**
 * Fades and slides its content in once, when it scrolls into view.
 * `as` picks the element (div, section, li, ...).
 */
export const Reveal = ({ as = "div", delay = 0, y = 18, className = "", children, ...rest }) => {
    const Tag = motion[as];
    return (
        <Tag
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.55, ease, delay }}
            className={className}
            {...rest}
        >
            {children}
        </Tag>
    );
};

const groupVariants = {
    hidden: {},
    show: (stagger = 0.08) => ({ transition: { staggerChildren: stagger } }),
};

const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

/**
 * Reveals its <StaggerItem> children one after another.
 * `onMount` animates immediately (for content already on screen, like the hero).
 */
export const Stagger = ({ as = "div", stagger = 0.08, onMount = false, className = "", children, ...rest }) => {
    const Tag = motion[as];
    const trigger = onMount
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -60px 0px" } };
    return (
        <Tag initial="hidden" {...trigger} custom={stagger} variants={groupVariants} className={className} {...rest}>
            {children}
        </Tag>
    );
};

export const StaggerItem = ({ as = "div", className = "", children, ...rest }) => {
    const Tag = motion[as];
    return (
        <Tag variants={itemVariants} className={className} {...rest}>
            {children}
        </Tag>
    );
};
