
// src/data/projects.js

import Solar from "../assets/Solar.jpg";
import Machine from "../assets/Machine.jpg";
import Cctv from "../assets/Cctv.jpg";
import App from "../assets/App.png";
import Ml from "../assets/Ml.jpg";
import Web from "../assets/Web.webp";

export const projects = [
  {
    id: 1,
    slug: "solar-energy-solutions",
    title: "Solar Energy Solutions",
    category: "Energy & Infrastructure",
    image: Solar,
    number: "01",
    description:
      "Reliable solar energy solutions designed to provide efficient power systems for homes, businesses and organizations.",
    challenge:
      "Unreliable electricity can disrupt business operations and everyday activities.",
    solution:
      "Our approach focuses on solar energy planning, system installation and power solutions based on individual client requirements.",
    technologies: [
      "Solar Installation",
      "Energy Systems",
      "Power Solutions",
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
      "Solar system planning",
      "Inverter installation",
      "Battery and panel integration",
      "Energy system support",
    ],
    nextSteps:
      "Every solar installation should be assessed according to the property, expected load and available equipment.",
  },

  {
    id: 2,
    slug: "industrial-equipment",
    title: "Industrial Equipment Solutions",
    category: "Technical Services",
    image: Machine,
    number: "02",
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
      "Technical assessment",
      "Equipment support",
      "Maintenance guidance",
      "Technical consultation",
    ],
    nextSteps:
      "The appropriate technical solution depends on the equipment type and the specific operational challenge.",
  },

  {
    id: 3,
    slug: "smart-security-systems",
    title: "Smart Security Systems",
    category: "Security & Surveillance",
    image: Cctv,
    number: "03",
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
      "CCTV installation",
      "Camera positioning",
      "Surveillance planning",
      "Security system support",
    ],
    nextSteps:
      "Every property requires an assessment to determine camera placement and the right surveillance configuration.",
  },

  {
    id: 4,
    slug: "mobile-application",
    title: "Mobile Application Development",
    category: "Software Development",
    image: App,
    number: "04",
    description:
      "Modern mobile application experiences designed to simplify everyday tasks and improve digital accessibility.",
    challenge:
      "Users need accessible digital platforms that make services easier to use.",
    solution:
      "We design and develop mobile-first application experiences with a focus on usability, performance and scalability.",
    technologies: [
      "Mobile Apps",
      "UI/UX",
      "Application Development",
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
      "Application planning",
      "UI/UX design",
      "Frontend development",
      "Backend integration",
    ],
    nextSteps:
      "The application architecture and technology choices should reflect the project's requirements and expected users.",
  },

  {
    id: 5,
    slug: "machine-learning",
    title: "Machine Learning Solutions",
    category: "Artificial Intelligence",
    image: Ml,
    number: "05",
    description:
      "Intelligent systems that use data and machine learning techniques to support analysis, predictions and smarter decisions.",
    challenge:
      "Making useful decisions from large amounts of data can be difficult without the right analytical tools.",
    solution:
      "We explore machine learning workflows, data processing and predictive models to solve practical problems.",
    technologies: [
      "Python",
      "Machine Learning",
      "Data Analysis",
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
      "Data analysis",
      "Predictive modelling",
      "Machine learning development",
      "AI solution exploration",
    ],
    nextSteps:
      "The right model depends on the quality of the available data, the problem and the intended application.",
  },

  {
    id: 6,
    slug: "web-development",
    title: "Modern Web Development",
    category: "Web Development",
    image: Web,
    number: "06",
    description:
      "Professional websites and digital platforms built to strengthen brand identity and improve business operations.",
    challenge:
      "Businesses need a professional online presence that communicates value and makes it easier for customers to connect.",
    solution:
      "We create responsive websites and web applications with modern interfaces, reliable functionality and room to grow.",
    technologies: [
      "React",
      "Node.js",
      "Web Development",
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
];
