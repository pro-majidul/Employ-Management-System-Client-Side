import useAuth from "../../hooks/UseAuth";
import Button from "../ui/Button";
import { Container } from "../ui/Section";
import { Reveal } from "../ui/Motion";

const CallToAction = () => {
    const { user } = useAuth();
    return (
        <section className="pb-16 md:pb-24">
            <Container>
                <Reveal y={28} className="rounded-2xl bg-ink-800 px-6 py-12 text-center dark:bg-ink-900 dark:ring-1 dark:ring-line-dark md:px-12 md:py-16">
                    <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white md:text-4xl">
                        Set up your team in a few minutes
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-lg text-ink-300">
                        Create an account, invite your HR lead and start logging hours today.
                    </p>
                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        {user ? (
                            <Button to="/dashboard" variant="inverse" size="lg">Open dashboard</Button>
                        ) : (
                            <Button to="/signup" variant="inverse" size="lg">Create an account</Button>
                        )}
                        <Button
                            to="/contactus"
                            variant="ghost"
                            size="lg"
                            className="!text-white hover:!bg-white/10"
                        >
                            Talk to us
                        </Button>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
};

export default CallToAction;
