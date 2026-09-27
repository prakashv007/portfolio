import Container from '../layout/Container';
import SectionTitle from '../ui/SectionTitle';

const highlights = [
    { icon: 'code', value: 'Core Java', label: 'OOP & Clean\nArchitecture' },
    { icon: 'terminal', value: '2+', label: 'Java Console\nApplications' },
    { icon: 'school', value: '8.28', label: 'Current CGPA\n(6th Semester)' },
    { icon: 'work_history', value: '3', label: 'Industry\nInternships' },
];

const About = () => {
    return (
        <section id="about" className="section section--alt">
            <Container>
                <SectionTitle
                    title="About Me"
                    subtitle="A quick look into who I am and what drives me"
                />
                <div className="about__grid">
                    <div className="about__text">
                        <p>
                            I am an aspiring <strong>Java Developer</strong> and <strong>B.Tech Information Technology</strong> student
                            (2023–2027) with a solid foundation in <strong>Core Java, Object-Oriented Programming (OOP), and SQL</strong>.
                        </p>
                        <p>
                            I enjoy building structured, reliable software—applying OOP principles across clean class architectures,
                            implementing custom exception handling to prevent runtime failures, and working with Java collections.
                            My recent projects include a real-world modeled <strong>Loan Eligibility & Risk Scoring Engine</strong> and a console-based <strong>Stock Trading Platform</strong>.
                        </p>
                        <p>
                            Complementing my Java skills, I have hands-on experience with <strong>SQL (MySQL), full-stack web development (React.js, Node.js), and data analytics</strong>,
                            giving me a well-rounded and practical perspective on end-to-end system design.
                        </p>
                        <p>
                            My goal is to launch my career as a <strong>Java Developer</strong> and contribute to developing high-performance,
                            scalable software in a growth-oriented organization.
                        </p>
                    </div>

                    <div className="about__highlights">
                        {highlights.map((item, index) => (
                            <div className="about__highlight-card" key={index}>
                                <div className="about__highlight-icon">
                                    <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>{item.icon}</span>
                                </div>
                                {item.value && <div className="about__highlight-value">{item.value}</div>}
                                <div className="about__highlight-label" style={{ whiteSpace: 'pre-line' }}>{item.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default About;
