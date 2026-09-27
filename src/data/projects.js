const projects = [
    {
        id: 1,
        title: 'Loan Eligibility & Risk Scoring Engine',
        badge: 'Core Java & OOP Project',
        thumbBg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #3b82f6 100%)',
        placeholderLabel: '☕ Loan Risk Scoring Engine',
        description:
            'Designed and developed a console-based Java application that evaluates loan applicants using credit score, debt-to-income ratio, employment type, and age. Applied Object-Oriented Programming across five classes (Applicant, LoanProduct, RiskEngine, EligibilityCalculator, LoanDecision), separating data storage, risk logic, and decision-making. Implemented custom exception handling to validate applicant data and based scoring thresholds on real-world Indian lending benchmarks.',
        tools: ['Core Java', 'OOP Design', 'Custom Exceptions', 'Lending Logic'],
        links: {
            github: 'https://github.com/prakashv007',
        },
    },
    {
        id: 2,
        title: 'Stock Trading Platform',
        badge: 'Java Console Application',
        thumbBg: 'linear-gradient(135deg, #064e3b 0%, #059669 50%, #10b981 100%)',
        placeholderLabel: '📈 Stock Trading Platform',
        description:
            'Built a console-based Java application to view real-time market data, execute buy/sell transactions, and track portfolio value and profit/loss. Utilized Java Collections Framework, object-oriented principles, and modular architecture for transaction processing and portfolio tracking.',
        tools: ['Java', 'Collections Framework', 'OOP', 'Console Application'],
        links: {
            github: 'https://github.com/prakashv007/codealpha_tasks',
        },
    },
    {
        id: 3,
        title: 'DigiDrive – Digital Asset Management System',
        badge: 'Hackathon Project | MERN Stack',
        image: '/assets/digidrive.png',
        thumbBg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
        placeholderLabel: '⭐ DigiDrive',
        description:
            'Built a full-stack digital asset platform for uploading, storing, and organizing files. Implemented secure file handling and a responsive user interface with React.js, Node.js, and MongoDB Atlas, deploying to production via Vercel and Render.',
        tools: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas'],
        links: {
            github: 'https://github.com/prakashv007/DigiDrive',
            live: 'https://digi-drive-ten.vercel.app/',
        },
    },
    {
        id: 4,
        title: 'SpicePot Restaurant Chain Analytics',
        badge: 'Operational Optimization Project',
        image: '/assets/spicepot.png',
        thumbBg: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        placeholderLabel: '🥘 SpicePot Analytics',
        description:
            'Analyzed sales data for 25+ restaurants to identify menu engineering opportunities and an 8.7% sales growth trend. Built IBM Cognos Analytics reports to diagnose and resolve delivery bottlenecks and slow service times.',
        tools: ['IBM Cognos Analytics', 'Sales Analytics', 'Menu Engineering'],
        links: {},
    },
    {
        id: 5,
        title: 'Customer Churn Prediction & Retention Strategy',
        badge: 'Data Analysis & ML Project',
        image: '/assets/customer churn.jpg',
        thumbBg: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)',
        placeholderLabel: '📉 Churn Prediction',
        description:
            'Performed customer churn analysis on 7,043 telecom customers using SQL, Python, and Power BI. Conducted cohort analysis to identify factors influencing customer retention and built a Logistic Regression model achieving 82% recall in churn prediction.',
        tools: ['SQL', 'Python', 'Power BI', 'Machine Learning'],
        links: {
            github: 'https://github.com/prakashv007/customer-churn-prediction',
        },
    },
];

export default projects;

