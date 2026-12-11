import Container from '../layout/Container';
import SectionTitle from '../ui/SectionTitle';

const highlights = [
    { icon: 'analytics', value: '3+', label: 'Data Analytics\nProjects' },
    { icon: 'query_stats', value: '82%', label: 'Churn Model\nRecall (7K+ Rows)' },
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
                            I am a final-year <strong>B.Tech Information Technology</strong> student (2023–2027) at
                            Anjalai Ammal Mahalingam Engineering College, aspiring to build a career as a <strong>Data Analyst</strong>.
                        </p>
                        <p>
                            I have hands-on experience with <strong>SQL, Python (Pandas, NumPy, Matplotlib, Seaborn), Microsoft Excel, Power BI, and IBM Cognos Analytics</strong> through
                            end-to-end analytics projects and internship experience. I developed a <strong>Customer Churn Prediction</strong> model achieving <strong>82% recall</strong> across 7,043 customer records,
                            analyzed <strong>SpicePot Restaurant Chain</strong> performance across 25+ outlets ($242K revenue, 8.7% growth), and built a <strong>Zomato Restaurant Market Analysis Dashboard</strong> in Power BI.
                        </p>
                        <p>
                            I have also completed the <strong>Deloitte / Forage Data Analytics Job Simulation</strong> and Google Data Analytics coursework,
                            strengthening my skills in data cleaning, ETL, exploratory data analysis, and KPI dashboard design.
                        </p>
                        <p>
                            My goal is to launch my career as a <strong>Data Analyst</strong> and help organizations make data-driven decisions through clear, actionable insights.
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
