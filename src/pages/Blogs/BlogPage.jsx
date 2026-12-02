import { Helmet } from "react-helmet-async";
import { FiArrowUpRight } from "react-icons/fi";
import { Container, PageHeader } from "../../component/ui/Section";
import { Stagger, StaggerItem } from "../../component/ui/Motion";
import Badge from "../../component/ui/Badge";

// External articles about the technology the platform is built with.
// Each opens on the publisher's site.
const articles = [
    {
        title: "The Future of Web Development",
        topic: "Web",
        excerpt: "Trends shaping the web, including AI-assisted design and progressive web apps.",
        link: 'https://www.geeksforgeeks.org/future-of-web-development/'
    },
    {
        title: "Why React Dominates Frontend Development",
        topic: "React",
        excerpt: "How React’s components, hooks and community made it the default choice for interfaces like this one.",
        link: 'https://medium.com/@manoharjgpsolutions/10-powerful-reasons-why-react-dominates-web-development-today-7d036ded43df'
    },
    {
        title: "Building Scalable Applications with Node.js",
        topic: "Node.js",
        excerpt: "Patterns for fast, reliable backends with Node.js and Express, like the API behind this app.",
        link: 'https://www.geeksforgeeks.org/building-scalable-applications-with-nodejs/'
    },
    {
        title: "Mastering TypeScript",
        topic: "TypeScript",
        excerpt: "Benefits and best practices for using static types in large JavaScript codebases.",
        link: 'https://www.telerik.com/blogs/mastering-typescript-benefits-best-practices'
    },
    {
        title: "The Rise of Serverless Computing",
        topic: "Serverless",
        excerpt: "A research overview of serverless platforms such as AWS Lambda and Firebase Functions.",
        link: 'https://dl.acm.org/doi/10.1145/3368454'
    },
    {
        title: "The Importance of UI/UX Design",
        topic: "Design",
        excerpt: "Why clear, usable interfaces matter, and the practices that make them work.",
        link: 'https://www.geeksforgeeks.org/importance-of-ui-ux-design/'
    },
];

const sourceOf = (url) => new URL(url).hostname.replace(/^www\./, '');

const BlogPage = () => {
    return (
        <>
            <Helmet>
                <title>Employee Management || Resources</title>
            </Helmet>

            <PageHeader
                title="Resources"
                description="Articles on the technology this platform is built with. Each one opens on the publisher’s site."
            />

            <Container className="py-16 md:py-20">
                <Stagger as="ul" stagger={0.07} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((post) => (
                        <StaggerItem
                            as="li"
                            key={post.link}
                            whileHover={{ y: -6, transition: { duration: 0.25 } }}
                        >
                            <a
                                href={post.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-[border-color,box-shadow] duration-300 hover:border-brand-200 hover:shadow-[0_24px_48px_-32px_rgba(52,69,196,0.55)] dark:border-line-dark dark:bg-ink-900 dark:hover:border-brand-700"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <Badge tone="brand">{post.topic}</Badge>
                                    <FiArrowUpRight
                                        aria-hidden="true"
                                        className="h-5 w-5 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600 dark:group-hover:text-brand-300"
                                    />
                                </div>
                                <h2 className="mt-5 text-xl font-bold leading-snug transition-colors group-hover:text-brand-700 dark:group-hover:text-brand-200">
                                    {post.title}
                                </h2>
                                <p className="mt-3 flex-1 leading-relaxed text-ink-500 dark:text-ink-300">{post.excerpt}</p>
                                <p className="mt-6 text-sm text-ink-400">
                                    {sourceOf(post.link)}
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </p>
                            </a>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </>
    );
};

export default BlogPage;
