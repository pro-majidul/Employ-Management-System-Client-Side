import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'
import { Container } from '../component/ui/Section';
import Button from '../component/ui/Button';

const columns = [
    {
        title: 'Product',
        links: [
            { to: '/', label: 'Home' },
            { to: '/#how-it-works', label: 'How it works' },
            { to: '/signup', label: 'Create an account' },
        ],
    },
    {
        title: 'Company',
        links: [
            { to: '/aboutus', label: 'About' },
            { to: '/contactus', label: 'Contact' },
            { to: '/terms', label: 'Terms & Privacy' },
        ],
    },
];

const Footer = () => {
    return (
        <footer className="bg-ink-800 text-ink-200 dark:bg-ink-900">
            <Container className="py-14">
                <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
                    {/* Brand */}
                    <div>
                        <Link to='/' className="inline-flex items-center gap-2.5 rounded-lg">
                            <img className='h-8 w-8' src={logo} alt="" />
                            <span className="font-display text-lg font-bold text-white">Employee Management</span>
                        </Link>
                        <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
                            Work sheets, HR verification and salary payments for small teams, in one place.
                        </p>
                    </div>

                    {columns.map(col => (
                        <div key={col.title}>
                            <h2 className="font-sans text-sm font-semibold text-white">{col.title}</h2>
                            <ul className="mt-4 space-y-3 text-sm">
                                {col.links.map(link => (
                                    <li key={link.label}>
                                        <Link to={link.to} className="text-ink-300 transition-colors hover:text-white">{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact prompt */}
                    <div>
                        <h2 className="font-sans text-sm font-semibold text-white">Need help setting up payroll?</h2>
                        <p className="mt-4 text-sm leading-relaxed text-ink-300">
                            Tell us about your team and we&apos;ll help you get started.
                        </p>
                        <Button to='/contactus' variant="inverse" size="sm" className="mt-5">Contact us</Button>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-ink-400 sm:flex-row sm:justify-between">
                    <p>&copy; {new Date().getFullYear()} Employee Management. All rights reserved.</p>
                    <Link to='/terms' className="hover:text-white">Terms &amp; Privacy</Link>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
