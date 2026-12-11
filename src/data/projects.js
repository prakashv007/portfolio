const projects = [
    {
        id: 1,
        title: 'Customer Churn Prediction & Retention Analysis',
        badge: 'Telecom Sector | SQL, Python, Power BI',
        image: '/assets/customer churn.jpg',
        thumbBg: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)',
        placeholderLabel: '📉 Churn Prediction',
        description:
            'Built a churn prediction model achieving 82% recall on 7,043 customer records using Logistic Regression, identifying key churn drivers through cohort and contract-based analysis in SQL. Designed a Power BI dashboard to visualize churn metrics and customer segments for stakeholder review.',
        tools: ['SQL', 'Python', 'Power BI', 'Logistic Regression'],
        links: {
            github: 'https://github.com/prakashv007/customer-churn-prediction',
        },
    },
    {
        id: 2,
        title: 'SpicePot Restaurant Chain Analytics',
        badge: 'BI & Operations | IBM Cognos Analytics',
        image: '/assets/spicepot.png',
        thumbBg: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        placeholderLabel: '🥘 SpicePot Analytics',
        description:
            'Analyzed sales performance across 25+ outlets, uncovering an 8.7% growth trend and $242K in revenue using IBM Cognos Reports and Dashboard modules. Built exploration reports identifying a 12.32-minute average delivery time and 8 PM peak-hour bottlenecks.',
        tools: ['IBM Cognos Analytics', 'Sales Analytics', 'KPI Reporting'],
        links: {},
    },
    {
        id: 3,
        title: 'Zomato Restaurant Market Analysis Dashboard',
        badge: 'Market Analytics | Power BI',
        image: '/assets/zomato.png',
        thumbBg: 'linear-gradient(135deg, #7f1d1d 0%, #dc2626 100%)',
        placeholderLabel: '🍽️ Zomato Market Dashboard',
        description:
            'Cleaned and transformed 500+ restaurant records across 10+ cities using Power Query, resolving missing values and formatting issues. Built dynamic Power BI visuals revealing a positive correlation between moderate pricing and customer satisfaction.',
        tools: ['Power BI', 'Power Query', 'Data Cleaning', 'Data Visualization'],
        links: {},
    },
    {
        id: 4,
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
        id: 5,
        title: 'Loan Eligibility & Risk Scoring Engine',
        badge: 'Core Java & OOP Project',
        thumbBg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #3b82f6 100%)',
        placeholderLabel: '☕ Loan Risk Scoring Engine',
        description:
            'Designed and developed a console-based Java application that evaluates loan applicants using credit score, debt-to-income ratio, employment type, and age. Applied Object-Oriented Programming across five classes (Applicant, LoanProduct, RiskEngine, EligibilityCalculator, LoanDecision) with custom exception handling and Indian lending benchmarks.',
        tools: ['Core Java', 'OOP Design', 'Custom Exceptions', 'Lending Logic'],
        links: {
            github: 'https://github.com/prakashv007',
        },
    },
];

export default projects;
