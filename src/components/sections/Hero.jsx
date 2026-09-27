import Container from '../layout/Container';
import Button from '../ui/Button';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            {/* Background orbs */}
            <div className="hero__orb hero__orb--1" />
            <div className="hero__orb hero__orb--2" />

            <Container>
                <div className="hero__grid">
                    <div className="hero__content">
                        <p className="hero__greeting">Hello, I'm</p>
                        <h1 className="hero__name">
                            Prakash V<span>.</span>
                        </h1>
                        <h2 className="hero__role">Aspiring Java Developer & IT Student</h2>
                        <p className="hero__tagline">
                            Strong foundation in Core Java, Object-Oriented Programming (OOP), and SQL. Passionate about designing robust architectures, clean exception handling, and data-informed software solutions.
                        </p>
                        <div className="hero__actions">
                            <Button variant="outline" href="#projects">
                                View Projects
                            </Button>
                            <Button variant="primary" href="/assets/resume.pdf" target="_blank">
                                Download Resume
                            </Button>
                        </div>
                    </div>

                    <div className="hero__visual">
                        <div className="hero__circle-bg">
                            <span className="hero__logo-text">PV</span>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default Hero;
