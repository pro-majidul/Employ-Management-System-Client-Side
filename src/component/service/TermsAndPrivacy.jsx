import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Container } from "../ui/Section";

// Rendered at /terms. Content describes what the app actually does with data.
const sections = [
  {
    title: "Using the service",
    body: [
      "Employee Management helps teams record work hours, verify employees and pay salaries. By creating an account or using the site, you agree to these terms.",
      "Use the service only for managing your own organization’s staff, and keep the information you enter accurate.",
    ],
  },
  {
    title: "Accounts and roles",
    body: [
      "Each account has one role: Employee, HR or Admin. The role decides which dashboard pages you can open.",
      "You are responsible for keeping your password private. Admins can promote employees to HR, change salaries and mark employees as fired. Fired employees can no longer sign in.",
    ],
  },
  {
    title: "Payments",
    body: [
      "Salary payments are made by card through Stripe. Card details are entered in Stripe’s form and processed by Stripe; the app does not store card numbers.",
      "For each payment we keep the employee, the month and year, the amount and the Stripe transaction ID.",
    ],
  },
  {
    title: "Information we collect",
    body: [
      "Account details: name, email address and profile photo.",
      "Employment details: role, designation, salary and bank account number.",
      "Work records: tasks, hours worked and dates entered in the work sheet.",
    ],
    list: true,
  },
  {
    title: "How information is shared",
    body: [
      "Your information is visible to people in your organization according to their role. We use Firebase for sign-in, Stripe for payments and an image host for profile photos. We do not sell personal information.",
    ],
  },
  {
    title: "Browser storage",
    body: [
      "The site stores a sign-in token and your light or dark theme preference in your browser’s local storage. Clearing your browser data signs you out and resets the theme.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "We may update these terms. When we do, we will change the date at the top of this page.",
    ],
  },
];

const TermsAndPrivacy = () => {
  return (
    <>
      <Helmet>
        <title>Employee Management || Terms &amp; Privacy</title>
      </Helmet>
      <Container narrow className="py-16 md:py-20">
        <h1 className="text-4xl font-bold md:text-5xl">Terms &amp; Privacy</h1>
        <p className="mt-4 text-ink-400">Last updated November 29, 2026</p>

        <div className="mt-12 space-y-12">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-bold">{section.title}</h2>
              {section.list ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-600 marker:text-ink-300 dark:text-ink-200">
                  {section.body.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : (
                section.body.map((p) => (
                  <p key={p} className="mt-4 leading-relaxed text-ink-600 dark:text-ink-200">{p}</p>
                ))
              )}
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="mt-4 leading-relaxed text-ink-600 dark:text-ink-200">
              Questions about these terms or your data?{" "}
              <Link to="/contactus" className="font-semibold text-brand-700 underline underline-offset-4 dark:text-brand-300">
                Contact us
              </Link>
              .
            </p>
          </section>
        </div>
      </Container>
    </>
  );
};

export default TermsAndPrivacy;
