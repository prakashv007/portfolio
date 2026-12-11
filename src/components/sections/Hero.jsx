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
                        <h2 className="hero__role">Aspiring Data Analyst & B.Tech IT Student</h2>
                        <p className="hero__tagline">
                            Hands-on experience with SQL, Python, Excel, Power BI, and IBM Cognos Analytics. Passionate about data cleaning, exploratory data analysis, dashboard development, and translating raw data into actionable business insights.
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
