import { Service, CaseStudy, Testimonial, Dashboard, TeamMember } from "@/types";

export const SERVICES: Service[] = [
  {
    id: "data-reporting",
    title: "Data Reporting",
    description: "Automated reporting solutions using JasperReports, Excel, and PDF generation",
    icon: "📊",
    features: [
      "JasperReports integration",
      "Excel automation",
      "PDF report generation",
      "Scheduled report delivery",
      "Custom report templates",
      "Multi-source data aggregation",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "dashboards",
    title: "Interactive Dashboards",
    description: "Real-time dashboards with Power BI and Tableau for data visualization",
    icon: "📈",
    features: [
      "Power BI dashboards",
      "Tableau visualizations",
      "Real-time data updates",
      "Interactive filters",
      "Custom KPI tracking",
      "Mobile-responsive design",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "sql-optimization",
    title: "SQL Development & Optimization",
    description: "Expert SQL development and database query optimization",
    icon: "🗄️",
    features: [
      "Complex query design",
      "Query optimization",
      "Database indexing",
      "Performance tuning",
      "Stored procedures",
      "Data warehousing",
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "api-integration",
    title: "API Integration & Automation",
    description: "Seamless API integration and workflow automation",
    icon: "🔌",
    features: [
      "REST API integration",
      "Workflow automation",
      "Data synchronization",
      "Real-time processing",
      "Error handling",
      "Rate limiting & monitoring",
    ],
    color: "from-orange-500 to-red-500",
  },
  {
    id: "etl",
    title: "Data Cleaning & ETL",
    description: "ETL pipelines for data cleaning and transformation",
    icon: "🔄",
    features: [
      "Data validation",
      "Cleansing processes",
      "Data transformation",
      "ETL pipeline design",
      "Duplicate detection",
      "Data quality monitoring",
    ],
    color: "from-indigo-500 to-blue-500",
  },
  {
    id: "custom-solutions",
    title: "Custom Reporting Solutions",
    description: "Tailored reporting solutions for your specific business needs",
    icon: "⚙️",
    features: [
      "Business logic implementation",
      "Custom data models",
      "Integration with existing systems",
      "Scalable architecture",
      "Performance optimization",
      "Ongoing support",
    ],
    color: "from-pink-500 to-rose-500",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "retail-analytics",
    title: "Retail Sales Analytics Platform",
    industry: "Retail",
    challenge:
      "Major retail chain had siloed sales data across multiple locations. Manual reports took 2 weeks to compile, missing real-time insights for decision making.",
    solution:
      "Implemented centralized data warehouse with automated ETL pipelines and real-time dashboards using Power BI. Connected 50+ store locations with daily data sync.",
    results: [
      "Reduced report generation time from 2 weeks to 2 hours",
      "Enabled real-time sales monitoring across all locations",
      "Identified cost-saving opportunities worth $2.3M annually",
      "Improved inventory management efficiency by 35%",
    ],
    images: {
      before:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23e0e7ff' width='400' height='300'/%3E%3Ctext x='200' y='150' font-size='24' fill='%234f46e5' text-anchor='middle' dy='.3em'%3EBefore: Siloed Data%3C/text%3E%3C/svg%3E",
      after:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23dbeafe' width='400' height='300'/%3E%3Ctext x='200' y='150' font-size='24' fill='%232563eb' text-anchor='middle' dy='.3em'%3EAfter: Unified Dashboard%3C/text%3E%3C/svg%3E",
    },
    technologies: ["SQL Server", "Power BI", "Python ETL", "Azure"],
  },
  {
    id: "financial-reporting",
    title: "Financial Reporting Automation",
    industry: "Finance",
    challenge:
      "Financial services company was manually compiling month-end reports from multiple accounting systems, prone to errors and delays.",
    solution:
      "Built automated JasperReports suite with scheduled daily and monthly reports. Integrated with GL system and created custom dashboards for financial KPIs.",
    results: [
      "Month-end closing time reduced by 60%",
      "Error rate decreased from 8% to 0.1%",
      "Audit compliance improved significantly",
      "CFO dashboard provides instant visibility to financial health",
    ],
    images: {
      before:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23fef2f2' width='400' height='300'/%3E%3Ctext x='200' y='150' font-size='24' fill='%23dc2626' text-anchor='middle' dy='.3em'%3EBefore: Manual Reports%3C/text%3E%3C/svg%3E",
      after:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23f0fdf4' width='400' height='300'/%3E%3Ctext x='200' y='150' font-size='24' fill='%2316a34a' text-anchor='middle' dy='.3em'%3EAfter: Automated Reports%3C/text%3E%3C/svg%3E",
    },
    technologies: ["JasperReports", "Oracle DB", "Excel Automation", "Java"],
  },
  {
    id: "healthcare-analytics",
    title: "Healthcare Patient Analytics",
    industry: "Healthcare",
    challenge:
      "Hospital network needed to analyze patient outcomes across 5 facilities but data was scattered in different EHR systems.",
    solution:
      "Created unified data lake consolidating EHR data and built interactive Tableau dashboards for clinical and operational metrics.",
    results: [
      "Unified patient data across all facilities",
      "Clinical decision support improved by 25%",
      "Operational efficiency increased by 18%",
      "Enabled predictive patient analytics",
    ],
    images: {
      before:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23fef3c7' width='400' height='300'/%3E%3Ctext x='200' y='150' font-size='24' fill='%23d97706' text-anchor='middle' dy='.3em'%3EBefore: Fragmented Data%3C/text%3E%3C/svg%3E",
      after:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23f3e8ff' width='400' height='300'/%3E%3Ctext x='200' y='150' font-size='24' fill='%239333ea' text-anchor='middle' dy='.3em'%3EAfter: Unified Analytics%3C/text%3E%3C/svg%3E",
    },
    technologies: ["Tableau", "PostgreSQL", "Python", "HIPAA Compliance"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Testing 1",
    company: "ABCD Solutions",
    role: "CFO",
    content:
      "The automated reporting system transformed how we analyze sales data. We went from waiting days for reports to making real-time decisions. Incredible ROI.",
    avatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%232563eb' width='100' height='100'/%3E%3Ccircle cx='50' cy='35' r='18' fill='white'/%3E%3Cpath d='M30 70 Q50 50 70 70 L70 80 L30 80 Z' fill='white'/%3E%3C/svg%3E",
    rating: 5,
  },
  {
    id: "testimonial-2",
    name: "Testing 2",
    company: "Dummy Inc",
    role: "Director of Operations",
    content:
      "Professional, knowledgeable, and delivered exactly what we needed. The ETL pipeline works flawlessly, and the dashboards are intuitive. Highly recommend!",
    avatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%239333ea' width='100' height='100'/%3E%3Ccircle cx='50' cy='35' r='18' fill='white'/%3E%3Cpath d='M30 70 Q50 50 70 70 L70 80 L30 80 Z' fill='white'/%3E%3C/svg%3E",
    rating: 5,
  },
  {
    id: "testimonial-3",
    name: "Testing 3",
    company: "TTT Enterprises",
    role: "Hospital Administrator",
    content:
      "We were struggling with data fragmentation. The unified analytics platform provided instant visibility into our operations. Game-changing investment.",
    avatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23059669' width='100' height='100'/%3E%3Ccircle cx='50' cy='35' r='18' fill='white'/%3E%3Cpath d='M30 70 Q50 50 70 70 L70 80 L30 80 Z' fill='white'/%3E%3C/svg%3E",
    rating: 5,
  },
];

export const DASHBOARDS: Dashboard[] = [
  {
    id: "dashboard-1",
    title: "Sales Performance Dashboard",
    description: "Real-time sales metrics with regional breakdown and trend analysis",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='300'%3E%3Crect fill='%23dbeafe' width='500' height='300'/%3E%3Ctext x='250' y='150' font-size='28' fill='%232563eb' text-anchor='middle' dy='.3em'%3ESales Dashboard%3C/text%3E%3C/svg%3E",
    category: "Sales",
    tools: ["Power BI", "SQL", "Excel"],
  },
  {
    id: "dashboard-2",
    title: "Customer Analytics Dashboard",
    description: "Customer lifetime value, retention metrics, and segmentation analysis",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='300'%3E%3Crect fill='%23e0e7ff' width='500' height='300'/%3E%3Ctext x='250' y='150' font-size='28' fill='%234f46e5' text-anchor='middle' dy='.3em'%3ECustomer Analytics%3C/text%3E%3C/svg%3E",
    category: "Customer",
    tools: ["Tableau", "Python", "PostgreSQL"],
  },
  {
    id: "dashboard-3",
    title: "Operational Efficiency Dashboard",
    description: "Key operational metrics, process efficiency, and performance indicators",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='300'%3E%3Crect fill='%23f0fdf4' width='500' height='300'/%3E%3Ctext x='250' y='150' font-size='28' fill='%2316a34a' text-anchor='middle' dy='.3em'%3EOperational Dashboard%3C/text%3E%3C/svg%3E",
    category: "Operations",
    tools: ["Power BI", "SQL Server"],
  },
  {
    id: "dashboard-4",
    title: "Financial Analytics Dashboard",
    description: "Revenue, expenses, profit margins, and financial forecasting",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='300'%3E%3Crect fill='%23fef3c7' width='500' height='300'/%3E%3Ctext x='250' y='150' font-size='28' fill='%23d97706' text-anchor='middle' dy='.3em'%3EFinancial Dashboard%3C/text%3E%3C/svg%3E",
    category: "Finance",
    tools: ["Tableau", "JasperReports", "Excel"],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-1",
    name: "Mohit Sharma",
    role: "Lead Data Analyst & Solutions Architect",
    experience: "8+ years",
    expertise: [
      "JasperReports",
      "SQL Optimization",
      "ETL Design",
      "Data Warehouse Architecture",
    ],
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232563eb' width='200' height='200'/%3E%3Ccircle cx='100' cy='70' r='35' fill='white'/%3E%3Cpath d='M60 130 Q100 100 140 130 L140 160 L60 160 Z' fill='white'/%3E%3C/svg%3E",
  },
  {
    id: "team-2",
    name: "Priya Patel",
    role: "Business Intelligence Developer",
    experience: "6+ years",
    expertise: [
      "Power BI",
      "Tableau",
      "DAX Programming",
      "Data Visualization",
    ],
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%239333ea' width='200' height='200'/%3E%3Ccircle cx='100' cy='70' r='35' fill='white'/%3E%3Cpath d='M60 130 Q100 100 140 130 L140 160 L60 160 Z' fill='white'/%3E%3C/svg%3E",
  },
  {
    id: "team-3",
    name: "Rajesh Kumar",
    role: "Database Architect",
    experience: "10+ years",
    expertise: [
      "SQL Server",
      "Oracle",
      "Query Optimization",
      "Database Administration",
    ],
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23dc2626' width='200' height='200'/%3E%3Ccircle cx='100' cy='70' r='35' fill='white'/%3E%3Cpath d='M60 130 Q100 100 140 130 L140 160 L60 160 Z' fill='white'/%3E%3C/svg%3E",
  },
];

export const CLIENT_INDUSTRIES = [
  "Retail & E-commerce",
  "Financial Services",
  "Healthcare",
  "Manufacturing",
  "Technology",
  "Hospitality",
  "Transportation",
  "Education",
];

export const CONTACT_METHODS = {
  phone: "+1 (555) 123-4567",
  email: "hello@dataanalytics.com",
  whatsapp: "https://wa.me/15551234567",
  address: "San Francisco, CA, USA",
};

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  github: "https://github.com",
  facebook: "https://facebook.com",
};
