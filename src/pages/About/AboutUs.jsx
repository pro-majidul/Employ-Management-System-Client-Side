import { Helmet } from "react-helmet-async";
import { FiUser } from "react-icons/fi";
import { Container, PageHeader, Section, SectionHeading } from "../../component/ui/Section";
import { Stagger, StaggerItem } from "../../component/ui/Motion";
import Avatar from "../../component/ui/Avatar";

const purpose = [
  {
    title: "Our mission",
    desc: "Make it simple for small teams to record work, check it and pay people correctly, without spreadsheets.",
  },
  {
    title: "Our vision",
    desc: "Every employee can see exactly what they worked and what they were paid, and every manager can trust the numbers.",
  },
];

const values = [
  { name: "Integrity", desc: "Pay is only sent for verified people and logged work." },
  { name: "Transparency", desc: "Employees can see every payment and its transaction ID." },
  { name: "Simplicity", desc: "Each role gets only the pages it needs, nothing more." },
  { name: "Collaboration", desc: "Employees, HR and admins work from the same record." },
  { name: "Security", desc: "Card details stay with Stripe; access is checked on every page." },
  { name: "Reliability", desc: "Hours, verifications and payments are saved as they happen." },
];

// Only the CEO has a real photo; other roles show a neutral avatar
const team = [
  { role: "CEO", focus: "Product direction and customer relationships.", image: "https://i.ibb.co.com/6XFDk6y/majidul.png" },
  { role: "CTO", focus: "Platform engineering, security and payments." },
  { role: "HR Manager", focus: "Onboarding, verification and employee support." },
];

const AboutUs = () => {
  return (
    <>
      <Helmet>
        <title>Employee Management || About</title>
      </Helmet>

      <PageHeader
        title="Built for teams that pay people every month"
        description="Employee Management started in 2022 to replace the spreadsheets small companies use to track hours and salaries."
      />

      {/* Mission & vision */}
      <Container className="py-16 md:py-20">
        <Stagger className="grid gap-6 md:grid-cols-2">
          {purpose.map((item) => (
            <StaggerItem
              key={item.title}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="rounded-2xl border border-line bg-white p-8 transition-[border-color,box-shadow] duration-300 hover:border-brand-200 hover:shadow-[0_24px_48px_-32px_rgba(52,69,196,0.55)] dark:border-line-dark dark:bg-ink-900 dark:hover:border-brand-700 md:p-10"
            >
              <h2 className="text-2xl font-bold">{item.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-500 dark:text-ink-300">{item.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>

      {/* Values */}
      <Section tone="white" className="border-y border-line dark:border-line-dark">
        <SectionHeading title="What we value" description="The principles behind how the product handles people and pay." />
        <Stagger as="dl" stagger={0.06} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line dark:border-line-dark dark:bg-line-dark sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <StaggerItem
              key={value.name}
              className="group bg-white p-7 transition-colors duration-300 hover:bg-brand-50 dark:bg-ink-900 dark:hover:bg-ink-800"
            >
              <dt className="font-display text-lg font-bold text-ink-800 transition-colors group-hover:text-brand-700 dark:text-white dark:group-hover:text-brand-200">
                {value.name}
              </dt>
              <dd className="mt-2 leading-relaxed text-ink-500 dark:text-ink-300">{value.desc}</dd>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeading title="The team" description="A small team covering product, engineering and HR." />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <StaggerItem
              key={member.role}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group rounded-2xl border border-line bg-white p-7 transition-[border-color,box-shadow] duration-300 hover:border-brand-200 hover:shadow-[0_24px_48px_-32px_rgba(52,69,196,0.55)] dark:border-line-dark dark:bg-ink-900 dark:hover:border-brand-700"
            >
              <div className="h-16 w-16 overflow-hidden rounded-full bg-ink-100 ring-4 ring-white transition-all duration-300 group-hover:ring-brand-100 dark:bg-ink-800 dark:ring-ink-900 dark:group-hover:ring-brand-900">
                {member.image ? (
                  <Avatar src={member.image} name={member.role} alt={`${member.role} portrait`} className="h-full w-full text-lg" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-ink-400">
                    <FiUser className="h-7 w-7" aria-hidden="true" />
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-xl font-bold">{member.role}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-500 dark:text-ink-300">{member.focus}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </>
  );
};

export default AboutUs;
