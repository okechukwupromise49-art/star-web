
// src/data/projects.js

import Solar2 from "../Portfolio/Solar2.jpg";
import Solar from "../Portfolio/solar.jpg";
import Machine from "../assets/Machine.jpg";
import Solar1 from "../Portfolio/Solar1.jpg";
import Solar3 from "../Portfolio/Solar3.jpg";
import Solar4 from "../Portfolio/Solar4.jpg";
import Solar5 from "../Portfolio/Solar5.jpg";
import Mach from "../Portfolio/Mach.jpg";
import Mach2 from "../Portfolio/Mach2.jpg";
import Cctv from "../Portfolio/Cctv.jpg";
import web from "../Portfolio/web.png";
import web1 from "../Portfolio/web1.png";
import web2 from "../Portfolio/web2.png";
import web3 from "../Portfolio/web3.png";
import web4 from "../Portfolio/web4.png";
import web5 from "../Portfolio/web5.png";
import web6 from "../Portfolio/web6.png";
import web7 from "../Portfolio/web7.png";
import web8 from "../Portfolio/web8.png";
import web9 from "../Portfolio/web9.png";
import Ml from "../Portfolio/Ml.png";
import Ml1 from "../Portfolio/Ml1.png";
import Ml2 from "../Portfolio/Ml2.png";
import mobile from "../Portfolio/mobile.png";
import mobile1 from "../Portfolio/Mobile1.jpeg";
import mobile2 from "../Portfolio/Mobile2.jpeg";
import mobile3 from "../Portfolio/Mobile3.jpeg";
import mobile4 from "../Portfolio/Mobile4.jpeg";
import mobile5 from "../Portfolio/Mobile5.jpeg";
import mobile6 from "../Portfolio/Mobile6.jpeg";
import mobile7 from "../Portfolio/Mobile7.jpeg";
import mobile8 from "../Portfolio/Mobile8.jpeg";
import mobile9 from "../Portfolio/Mobile9.jpeg";
export const projects = [
  

  {
    id: 1,
    slug: "mobile-application",
    title: "Mobile Application Development",
    category: "Software Development",
    images: [
       { src: mobile, alt: " Project" },
       { src: mobile1, alt: " Project" },
       { src: mobile2, alt: " Project" },
       { src: mobile3, alt: " Project" },
       { src: mobile4, alt: " Project" },
       { src: mobile5, alt: " Project" },
       { src: mobile6, alt: " Project" },
       { src: mobile7, alt: " Project" },
       { src: mobile8, alt: " Project" },
       { src: mobile9, alt: " Project" },

],
    number: "01",
    description:
      "Modern mobile application experiences designed to simplify everyday tasks and improve digital accessibility.",
    challenge:
      "Users need accessible digital platforms that make services easier to use.",
    solution:
      "We design and develop mobile-first application experiences with a focus on usability, performance and scalability.",
    technologies: [
      "Mobile Apps",
      "UI/UX Design",
      "Application Development",
      "Android App Development",
      "iOS App Development",
      "Cross-Platform App Development",
      "React Native Development",
      "Flutter Development",
      "Mobile App Prototyping",
      "Mobile App Architecture",
      "API Development and Integration",
      "Backend Development",
      "Database Integration",
      "JWT Authentication",
      "Push Notification Integration",
      "Payment Gateway Integration",
      "Real-Time Messaging and Chat",
      "Cloud Integration",
      "Mobile App Security",
      "Third-Party Service Integration",
      "App Testing and Debugging",
      "App Store Deployment",
      "Google Play Store Deployment",
      "Mobile App Maintenance",
      "App Performance Optimization",
      "App Updates and Upgrades",
      "AI-Powered Mobile Applications",
      "GPS and Location-Based Services",
      "Offline-First Application Development",
      "Mobile Dashboard Development",
      "Enterprise Mobile Solutions"
],
    overview:
      "We approach application development by understanding user needs, designing intuitive interfaces and building functional digital experiences.",
    objectives: [
      "Understand the target users and their needs.",
      "Create a clear application structure.",
      "Develop responsive and intuitive interfaces.",
      "Build with future improvements in mind.",
    ],
    services: [
      "Application Planning",
      "UI/UX Design",
      "Frontend Development",
      "Backend Development",
      "API Development and Integration",
      "RESTful API Development",
      "JWT Authentication and Authorization",
      "User Authentication Systems",
      "Database Design and Management",
      "Database Integration",
      "Web Application Development",
      "Mobile Application Development",
      "Full-Stack Development",
      "Admin Dashboard Development",
      "User Dashboard Development",
      "Payment Gateway Integration",
      "Third-Party API Integration",
      "Role-Based Access Control",
      "Secure Login and Registration Systems",
      "Real-Time Application Development",
      "Cloud Integration",
      "Application Testing and Debugging",
      "Website Deployment and Hosting",
      "Application Maintenance and Support",
      "Performance Optimization",
      "Software Updates and Upgrades",
      "E-Commerce Application Development",
      "Custom Software Development",
      "Progressive Web App (PWA) Development",
      "Software Security Implementation",
      "Application Scalability Solutions"
],
    nextSteps:
      "The application architecture and technology choices should reflect the project's requirements and expected users.",
  },

  {
    id: 2,
    slug: "machine-learning",
    title: "Machine Learning Solutions",
    category: "Artificial Intelligence",
    images: [
            { src: Ml2, alt: "Machine Learning" },
           { src: Ml, alt: "Machine Learning" },
           { src: Ml1, alt: "Machine Learning" },
           
    ],
    number: "02",
    description:
      "Intelligent systems that use data and machine learning techniques to support analysis, predictions and smarter decisions.",
    challenge:
      "Making useful decisions from large amounts of data can be difficult without the right analytical tools.",
    solution:
      "We explore machine learning workflows, data processing and predictive models to solve practical problems.",
  technologies: [
  // Programming Languages
  "Python",
  "R",
  "SQL",

  // AI & Machine Learning
  "Artificial Intelligence (AI)",
  "Machine Learning",
  "Deep Learning",
  "Neural Networks",
  "Generative AI",
  "Predictive Analytics",
  "Predictive Modelling",
  "Reinforcement Learning",
  "Model Training and Evaluation",
  "Model Optimization",
  "Model Fine-Tuning",
  "AI Model Deployment",

  // Data Science & Analytics
  "Data Analysis",
  "Data Science",
  "Data Visualization",
  "Statistical Analysis",
  "Data Mining",
  "Data Cleaning and Preprocessing",
  "Feature Engineering",
  "Big Data Analytics",
  "Business Intelligence",
  "Exploratory Data Analysis (EDA)",

  // AI Specializations
  "Natural Language Processing (NLP)",
  "Computer Vision",
  "Image Recognition",
  "Object Detection",
  "Text Classification",
  "Sentiment Analysis",
  "Speech Recognition",
  "Time Series Forecasting",
  "Intelligent Recommendation Systems",

  // Generative AI & LLMs
  "Large Language Models (LLMs)",
  "Retrieval-Augmented Generation (RAG)",
  "AI Chatbot Development",
  "AI Agents",
  "Agentic AI",
  "Prompt Engineering",
  "LLM Integration",
  "Vector Search",
  "Semantic Search",
  "AI API Integration",
  "AI Workflow Automation",

  // Machine Learning Frameworks
  "TensorFlow",
  "PyTorch",
  "Keras",
  "Scikit-learn",
  "XGBoost",
  "LightGBM",

  // Data Processing & Visualization Tools
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Seaborn",
  "Plotly",
  "Power BI",

  // NLP & AI Frameworks
  "Hugging Face",
  "LangChain",
  "LlamaIndex",
  "spaCy",
  "NLTK",

  // Computer Vision Technologies
  "OpenCV",
  "YOLO",
  "Image Processing",

  // Vector Databases
  "FAISS",
  "ChromaDB",
  "Pinecone",

  // Backend & Deployment
  "FastAPI",
  "Flask",
  "Streamlit",
  "Docker",
  "MLflow",
  "MLOps",
  "Model Monitoring",
  "Cloud AI Deployment",

  // Development & Research
  "Jupyter Notebook",
  "Google Colab",
  "Kaggle",
  "Git",
  "GitHub",
  "AI Research and Prototyping",
  "Custom AI Solutions"
],
    overview:
      "Our AI and machine learning approach begins with understanding the problem, preparing relevant data and selecting appropriate modelling techniques.",
    objectives: [
      "Define the problem to be solved.",
      "Understand and prepare relevant data.",
      "Explore suitable machine learning models.",
      "Evaluate model performance.",
    ],
    services: [
  "Data Analysis",
  "Predictive Modelling",
  "Machine Learning Development",
  "AI Solution Exploration",
  "Artificial Intelligence Development",
  "Deep Learning Solutions",
  "Data Science Consulting",
  "Data Cleaning and Preprocessing",
  "Exploratory Data Analysis",
  "Data Visualization and Reporting",
  "Statistical Analysis",
  "Predictive Analytics",
  "Business Intelligence Solutions",
  "Natural Language Processing (NLP)",
  "Computer Vision Solutions",
  "AI Chatbot Development",
  "Generative AI Development",
  "Large Language Model (LLM) Integration",
  "Retrieval-Augmented Generation (RAG)",
  "AI Agent Development",
  "Intelligent Recommendation Systems",
  "Image Recognition and Object Detection",
  "Sentiment Analysis and Text Classification",
  "AI Workflow Automation",
  "Custom AI Model Development",
  "Machine Learning Model Training",
  "Model Evaluation and Optimization",
  "AI Model Deployment",
  "Model Fine-Tuning",
  "AI API Integration",
  "Data Mining and Pattern Recognition",
  "Time Series Forecasting",
  "AI-Powered Application Development",
  "MLOps and Model Monitoring",
  "AI Research and Prototyping"
],
    nextSteps:
      "The right model depends on the quality of the available data, the problem and the intended application.",
  },

  {
    id: 3,
    slug: "web-development",
    title: "Modern Web Development",
    category: "Web Development",
    images: [
           { src: web1, alt: "Fullstack" },
           { src: web, alt: "Project"  },
           { src: web2, alt: "Website" },
           { src: web3, alt: "Website" },
           { src: web4, alt: "Website" },
           { src: web5, alt: "Website" },
           { src: web6, alt: "Project"  },
           { src: web7, alt: "Website" },
           { src: web8, alt: "Website" },
           { src: web9, alt: "Website" },
          
     
    
    ],
    number: "03",
    description:
      "Professional websites and digital platforms built to strengthen brand identity and improve business operations.",
    challenge:
      "Businesses need a professional online presence that communicates value and makes it easier for customers to connect.",
    solution:
      "We create responsive websites and web applications with modern interfaces, reliable functionality and room to grow.",
    technologies: [
  // Frontend Development
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Vue.js",
  "Tailwind CSS",
  "Bootstrap",
  "Material UI",
  "Redux Toolkit",
  "React Hooks",
  "Responsive Web Design",

  // Backend Development
  "Node.js",
  "Express.js",
  "Python",
  "Django",
  "Flask",
  "FastAPI",
  "REST API Development",
  "GraphQL",
  "Microservices Architecture",

  // Databases
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "Firebase",
  "Redis",

  // Authentication & Security
  "JWT Authentication",
  "OAuth 2.0",
  "Role-Based Access Control",
  "Session Management",
  "API Security",
  "Authentication and Authorization",

  // API & Integration
  "RESTful APIs",
  "API Development",
  "API Integration",
  "Third-Party API Integration",
  "Webhooks",
  "Socket.IO",
  "WebSockets",

  // Development Tools
  "Git",
  "GitHub",
  "VS Code",
  "Postman",
  "npm",
  "Vite",

  // Deployment & Cloud
  "Vercel",
  "Render",
  "Netlify",
  "Docker",
  "Cloud Deployment",
  "CI/CD",

  // Testing & Optimization
  "Jest",
  "Vitest",
  "Cypress",
  "Application Testing",
  "Performance Optimization",
  "SEO Optimization",
  "Web Security",
  "Progressive Web Apps (PWA)",

  // Web Development Solutions
  "Full-Stack Development",
  "E-Commerce Development",
  "Admin Dashboard Development",
  "Content Management Systems",
  "Real-Time Web Applications",
  "Custom Web Application Development"
],
    overview:
      "We build digital experiences around the needs of businesses and their customers, combining thoughtful interfaces with functional application development.",
    objectives: [
      "Understand the business and its audience.",
      "Plan the website structure and user experience.",
      "Develop responsive interfaces.",
      "Integrate the required functionality.",
    ],
    services: [
      "Website development",
      "Frontend engineering",
      "Backend development",
      "Web application development",
    ],
    nextSteps:
      "Each website is planned around its purpose, audience, functionality and future growth requirements.",
  },
  {
    id: 4,
    slug: "solar-energy-solutions",
    title: "Solar Energy Solutions",
    category: "Energy & Infrastructure",
    images: [
      { src: Solar5, alt: "Solar Panel Installation" },
      { src: Solar1, alt: "Solar Installation Project" },
      { src: Solar4, alt: "Solar Inverter Installation" },
      { src: Solar2, alt: "Solar Inverter Installation" },
      { src: Solar3, alt: "Solar Energy System" },
      { src: Solar, alt: "Solar Energy System" },
],
    number: "01",
    description:
      "Reliable solar energy solutions designed to provide efficient power systems for homes, businesses and organizations.",
    challenge:
      "Unreliable electricity can disrupt business operations and everyday activities.",
    solution:
      "Our approach focuses on solar energy planning, system installation and power solutions based on individual client requirements.",
    technologies: [
  // Solar Energy Technologies
  "Solar Installation",
  "Solar Panel Technology",
  "Photovoltaic (PV) Systems",
  "Monocrystalline Solar Panels",
  "Polycrystalline Solar Panels",
  "Bifacial Solar Panels",
  "Hybrid Solar Systems",
  "Off-Grid Solar Systems",
  "On-Grid Solar Systems",

  // Solar Streetlight Technologies
  "Solar Street Lights",
  "All-in-One Solar Street Lights",
  "Integrated Solar Street Lights",
  "Split-Type Solar Street Lights",
  "Smart Street Lighting Systems",
  "LED Street Lighting",
  "Solar Floodlights",
  "Motion Sensor Lighting",
  "Automatic Lighting Control",
  "Photocell Light Sensors",

  // Power & Energy Systems
  
  "Solar Inverter Technology",
  "Hybrid Inverters",
  "Pure Sine Wave Inverters",
  "Solar Charge Controllers",
  "MPPT Technology",
  "PWM Charge Controllers",
  "Lithium Battery Technology",
  "LiFePO4 Battery Systems",
  "Deep-Cycle Battery Systems",
  

 
],
    overview:
      "We approach energy projects by considering power requirements, equipment capacity, installation conditions and the client's long-term energy needs.",
    objectives: [
      "Understand the client's electricity requirements.",
      "Identify a suitable solar and inverter configuration.",
      "Plan an installation around safety and efficiency.",
      "Provide a practical solution for reliable power.",
    ],
    services: [
  "Solar System Planning",
  "Inverter Installation",
  "Battery and Panel Integration",
  "Energy System Support",
  "Residential Solar Installation",
  "Commercial Solar Installation",
  "Industrial Solar Installation",
  "Solar Streetlight Installation",
  "Solar Streetlight Sales and Supply",
  "Solar Floodlight Installation",
  "Solar Panel Sales and Supply",
  "Solar Inverter Sales and Supply",
  "Solar Battery Sales and Supply",
  "Hybrid Solar System Installation",
  "Off-Grid Solar System Installation",
  "On-Grid Solar System Installation",
  "Solar System Design and Configuration",
  "Solar Load Assessment",
  "Energy Audit and Consultation",
  "Power Backup Solutions",
  "Inverter and Battery Replacement",
  "Solar System Repair and Troubleshooting",
  "Solar System Maintenance and Servicing",
  "Solar Panel Cleaning and Maintenance",
  "Battery Bank Installation",
  "Solar Charge Controller Installation",
  "Solar System Upgrades and Expansion",
  "Solar Water Pump Installation",
  "Solar CCTV Power Solutions",
  "Smart Energy Monitoring",
  "Electrical Wiring and Installation",
  "Energy Storage Solutions",
  "Solar System Inspection",
  "Solar System Testing and Commissioning",
  "Preventive Maintenance",
  "Energy Efficiency Consultation"
],
    nextSteps:
      "Every solar installation should be assessed according to the property, expected load and available equipment.",
  },

  {
    id: 5,
    slug: "industrial-equipment",
    title: "Industrial Equipment Solutions",
    category: "Technical Services",
    images: [
       { src: Mach2, alt: "Solar Installation Project" },
       { src: Machine, alt: "Solar Panel Installation" },
       { src: Mach, alt: "Solar Installation Project" },
 

],
    number: "05",
    description:
      "Technical equipment support and machine solutions focused on helping organizations maintain reliable operations.",
    challenge:
      "Equipment problems can affect productivity and operational efficiency.",
    solution:
      "Our approach focuses on technical assessment, equipment support and practical solutions tailored to operational needs.",
    technologies: [
      "Technical Support",
      "Equipment",
      "Maintenance",
    ],
    overview:
      "We focus on understanding equipment requirements and identifying practical technical solutions that support everyday operations.",
    objectives: [
      "Understand the equipment and its intended use.",
      "Identify technical problems and requirements.",
      "Explore appropriate support solutions.",
      "Improve operational reliability.",
    ],
    services: [
      "Technical Assessment",
      "Equipment Support",
      "Maintenance Guidance",
      "Technical Consultation",
      "Photocopier Repair",
      "Photocopier Sales and Supply",
      "Photocopier Servicing",
      "Photocopier Exchange and Swap",
      "Photocopier Installation and Setup",
      "Photocopier Troubleshooting",
      "Photocopier Parts Replacement",
      "Preventive Maintenance"
],
    nextSteps:
      "The appropriate technical solution depends on the equipment type and the specific operational challenge.",
  },

  {
    id: 6,
    slug: "smart-security-systems",
    title: "Smart Security Systems",
    category: "Security & Surveillance",
    image: Cctv,
    number: "06",
    description:
      "Modern CCTV and surveillance solutions that help businesses and property owners improve security and visibility.",
    challenge:
      "Businesses and property owners need better visibility and monitoring of their environments.",
    solution:
      "We provide security system planning and CCTV installation designed around the client's property and monitoring needs.",
    technologies: [
      "CCTV",
      "Surveillance",
      "Security Systems",
    ],
    overview:
      "Our security solutions focus on selecting suitable surveillance equipment and planning camera coverage around the client's environment.",
    objectives: [
      "Understand the property's security requirements.",
      "Identify appropriate camera locations.",
      "Plan suitable surveillance coverage.",
      "Support effective monitoring.",
    ],
    services: [
        "CCTV Installation",
        "Camera Positioning",
        "Surveillance Planning",
        "Security System Support",
        "CCTV Camera Sales and Supply",
        "CCTV System Maintenance",
        "CCTV Repair and Troubleshooting",
        "IP Camera Installation",
        "Wireless CCTV Installation",
        "Remote Monitoring Setup",
        "Mobile App CCTV Configuration",
        "DVR and NVR Installation",
        "DVR and NVR Configuration",
        "Security Camera Upgrades",
        "Video Surveillance System Design",
        "Access Control System Installation",
        "Biometric Security Installation",
        "Video Doorbell Installation",
        "Motion Detection Configuration",
        "Network and Camera Configuration",
        "CCTV System Inspection",
        "Security System Integration",
        "Camera Replacement and Upgrades",
        "Data Storage and Backup Configuration",
        "Preventive Security System Maintenance"
],
    nextSteps:
      "Every property requires an assessment to determine camera placement and the right surveillance configuration.",
  },
];
