/* eslint-disable react/prop-types */
import { Reveal, Stagger, StaggerItem } from "./Motion";

/** Page-width wrapper used by every section, so edges line up across the site. */
export const Container = ({ narrow = false, className = "", children }) => (
    <div className={`mx-auto w-full ${narrow ? "max-w-3xl" : "max-w-content"} px-5 sm:px-8 ${className}`}>{children}</div>
);

/** Vertical rhythm for marketing sections. `tone` switches the background band. */
export const Section = ({ id, tone = "plain", className = "", children, ...rest }) => {
    const tones = {
        plain: "",
        white: "bg-white dark:bg-ink-900",
        ink: "bg-ink-800 text-ink-100 dark:bg-ink-900",
    };
    return (
        <section id={id} className={`py-16 md:py-24 ${tones[tone]} ${className}`} {...rest}>
            <Container>{children}</Container>
        </section>
    );
};

/** Section heading + optional supporting line. Left-aligned by default; fades in on scroll. */
export const SectionHeading = ({ title, description, align = "left", as: Tag = "h2", className = "" }) => (
    <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
        <Tag className="text-3xl font-bold leading-tight md:text-4xl">{title}</Tag>
        {description && (
            <p className="mt-4 text-lg leading-relaxed text-ink-500 dark:text-ink-300">{description}</p>
        )}
    </Reveal>
);

/** Title band at the top of inner pages (About, Contact, ...). Animates in on load. */
export const PageHeader = ({ title, description, children }) => (
    <header className="border-b border-line bg-white dark:border-line-dark dark:bg-ink-950">
        <Container className="py-14 md:py-20">
            <Stagger onMount stagger={0.1} className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                    <StaggerItem as="h1" className="text-4xl font-extrabold leading-tight md:text-5xl">
                        {title}
                    </StaggerItem>
                    {description && (
                        <StaggerItem as="p" className="mt-4 text-lg leading-relaxed text-ink-500 dark:text-ink-300">
                            {description}
                        </StaggerItem>
                    )}
                </div>
                {children && <StaggerItem className="shrink-0">{children}</StaggerItem>}
            </Stagger>
        </Container>
    </header>
);
