/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  CertificationEntry,
  EducationEntry,
  Project,
  SkillGroup,
  WorkEntry,
} from "./types";

export const PROFILE = {
  name: "Vinay N V",
  location: "Shimoga, India",
  headline: "AI & ML Engineer | Software Developer",
  email: "nv.vinay2005@gmail.com",
  phone: "+91 9019943491",
  phoneHref: "tel:+919019943491",
  linkedinUrl: "https://linkedin.com/in/vinay-nv-aiml",
  linkedinDisplay: "linkedin.com/in/vinay-nv-aiml",
  githubUrl: "https://github.com/nvvinay",
  githubDisplay: "github.com/nvvinay",
  about:
    "I am a final-year B.E. student in Artificial Intelligence and Machine Learning at JNNCE, Shivamogga. I have hands-on experience in Machine Learning, Deep Learning, Computer Vision and Data Analysis. I am the Co-founder of DeepFish AI LLP, a DPIIT-recognised startup under Startup India. I enjoy building real-time AI systems and practical technology solutions.",
  resumeAssetPath: "/assets/aistudio/Vinay_Resume_75e685cd.pdf",
};

export const PROJECTS: Project[] = [
  {
    title: "DeepFish AI",
    subtitle: "Real-Time Fish Species Identification Using Deep Learning",
    emoji: "🐟",
    gradient: "linear-gradient(140deg, #1e3a8a, #0ea5e9)",
    about:
      "Co-developed an AI-powered solution for real-time fish species identification under DeepFish AI LLP, recognised through DPIIT Startup India and MSME registration.",
    features: [
      "Co-developed an AI-powered solution for real-time fish species identification",
      "Built an image-based species classification pipeline using YOLOv8 detection and CNN classification",
      "Achieved 93% detection performance with real-time OpenCV inference",
      "Developed under DeepFish AI LLP, recognised through DPIIT Startup India and MSME registration",
    ],
    link: "github.com/nvvinay",
    year: "DPIIT Startup India",
    tech: ["Python", "YOLOv8", "CNN", "OpenCV", "Deep Learning", "Computer Vision"],
    featured: true,
    badge: "Flagship • DPIIT Startup India & MSME",
    category: "cv",
  },
  {
    title: "SAFETEEN",
    subtitle: "AI-Powered Teen Safety & Social Media Addiction Prevention Ecosystem",
    emoji: "🛡️",
    gradient: "linear-gradient(140deg, #4f46e5, #7c3aed)",
    about:
      "Engineered an AI-driven age-restriction and teen digital wellbeing ecosystem combining on-device facial liveness, age estimation, multi-child profile identification, and Android Accessibility Service enforcement.",
    features: [
      "Engineered an AI-driven age-restriction system using facial detection, blink-based liveness verification and apparent-age estimation",
      "Integrated MobileFaceNet with 192-dimensional facial embeddings and TensorFlow Lite",
      "Implemented multi-child profile identification",
      "Developed Android Accessibility Service in Kotlin for app restriction enforcement",
      "Implemented parent-authorised PIN access, screen-time tracking and configurable app time limits",
    ],
    link: "github.com/nvvinay",
    year: "Flagship Ecosystem",
    tech: [
      "Flutter",
      "Dart",
      "Python",
      "TensorFlow Lite",
      "Google ML Kit",
      "Kotlin",
      "Android Accessibility Service",
    ],
    featured: true,
    badge: "Flagship • Edge AI & Android",
    category: "mobile-ai",
  },
  {
    title: "AI-Powered Microsleep Detection",
    subtitle: "Real-Time Driver Drowsiness Monitoring & Alert System",
    emoji: "👁️",
    gradient: "linear-gradient(140deg, #b91c1c, #dc2626)",
    about:
      "Real-time driver drowsiness monitoring system using computer vision, facial landmark analysis, and Eye Aspect Ratio (EAR)-based analysis to detect early signs of microsleep and generate driver fatigue alerts.",
    features: [
      "Developed a real-time driver drowsiness monitoring system using computer vision and facial landmark analysis to identify early signs of microsleep.",
      "Integrated Eye Aspect Ratio (EAR)-based analysis to detect prolonged eye closure and identify potential drowsiness patterns.",
      "Implemented real-time alert generation to warn drivers when potential microsleep or fatigue indicators are detected.",
    ],
    link: "github.com/nvvinay",
    year: "Mini Project",
    tech: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    featured: false,
    category: "cv",
  },
  {
    title: "CellRoute AI",
    subtitle: "Cellular-Aware Intelligent Routing for V2X Communication",
    emoji: "🚗",
    gradient: "linear-gradient(140deg, #059669, #10b981)",
    about:
      "Cellular-aware intelligent routing engine for reliable Vehicle-to-Everything (V2X) communication across Bangalore, using graph neural routing pipelines and large-scale travel-time simulation to balance connectivity reliability and travel time.",
    features: [
      "Built a cellular-aware intelligent routing engine for reliable Vehicle-to-Everything (V2X) communication across Bangalore, optimising vehicle paths using real-time cellular connectivity, signal attenuation and travel-time metrics.",
      "Developed graph neural routing pipelines with large-scale travel-time simulation to select routes that balance connectivity reliability and travel time.",
    ],
    link: "github.com/nvvinay",
    year: "MAHE Mobility Challenge",
    tech: ["Graph Neural Networks", "V2X", "Travel-Time Simulation"],
    featured: false,
    category: "routing",
  },
];

export const WORK_ENTRIES: WorkEntry[] = [
  {
    company: "Elevate Labs",
    role: "Data Analyst Intern",
    period: "February 2026 – March 2026",
    locationOrMode: "Remote",
    description:
      "Worked as a Data Analyst Intern, focusing on data processing, analysis and visualization to generate meaningful insights from datasets.",
    bullets: [
      "Processed and analysed 1,500+ data records using Microsoft Excel, SQL and Python to identify patterns and extract meaningful insights.",
      "Performed data cleaning, data organization and analytical operations to improve data quality and support accurate analysis.",
      "Developed interactive Power BI dashboards to present analytical findings and support data-driven decision-making.",
      "Applied analytical thinking and problem-solving skills while working with practical data analysis tasks.",
    ],
    tagsLabel: "Technologies",
    tags: ["Excel", "SQL", "Python", "Power BI", "Data Analysis"],
    category: "internship",
    badgeBg: "#2563EB",
    badgeFg: "#fff",
  },
  {
    company: "Infosys Springboard",
    role: "AI Intern – Infosys Springboard Virtual Internship 6.0",
    period: "October 2025 – December 2025",
    locationOrMode: "Remote",
    description:
      "Completed the Infosys Springboard Virtual Internship 6.0, gaining practical exposure to machine learning concepts, data processing and model evaluation through hands-on problem statements.",
    bullets: [
      "Developed and tested machine learning solutions using NumPy, Pandas and Scikit-learn.",
      "Worked on real-world problem statements involving data processing and machine learning techniques.",
      "Applied data analysis and preprocessing concepts while preparing datasets for machine learning tasks.",
      "Strengthened analytical thinking, problem-solving and model evaluation skills through practical exercises.",
    ],
    tagsLabel: "Technologies",
    tags: ["Python", "NumPy", "Pandas", "Scikit-learn", "Machine Learning"],
    category: "internship",
    badgeBg: "#0EA5E9",
    badgeFg: "#fff",
  },
  {
    company: "ACM Student Chapter, JNNCE",
    role: "ACM Student Chapter – Treasurer",
    period: "2026 – Present",
    locationOrMode: "Shivamogga, India",
    description:
      "Serving as Treasurer of the ACM Student Chapter at JNNCE, contributing to financial management, budgeting and organizational activities associated with student engagement and technical events.",
    bullets: [
      "Managed budgeting, expense tracking and financial planning for chapter activities and technical events.",
      "Maintained financial records and monitored expenses to support transparent financial management.",
      "Assisted in financial planning and resource allocation for student chapter initiatives.",
      "Supported strategic planning and coordination of activities aimed at improving student engagement.",
      "Contributed to the smooth organization of technical events through financial administration and teamwork.",
    ],
    tagsLabel: "Skills",
    tags: [
      "Financial Management",
      "Budgeting",
      "Leadership",
      "Team Collaboration",
      "Planning and Organization",
    ],
    category: "leadership",
    badgeBg: "#1D4ED8",
    badgeFg: "#fff",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming",
    items: ["Python", "C", "SQL", "Dart", "Kotlin", "Java (Basics)"],
  },
  {
    title: "AI / ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Generative AI",
      "Agentic AI",
    ],
  },
  {
    title: "Libraries",
    items: ["TensorFlow", "YOLOv8", "OpenCV", "MediaPipe", "NumPy", "Pandas"],
  },
  {
    title: "Data Analytics",
    items: ["Data Analysis", "Power BI", "Microsoft Excel", "MySQL"],
  },
  {
    title: "App / Web / Deployment",
    items: ["Flutter", "React", "Streamlit", "Docker", "Kubernetes"],
  },
  {
    title: "Tools",
    items: [
      "Git",
      "GitHub",
      "Jupyter Notebook",
      "Google Colab",
      "Linux",
      "VS Code",
      "Hugging Face",
    ],
  },
];

export const SOFT_SKILLS: string[] = [
  "Leadership",
  "Team Collaboration",
  "Problem Solving",
  "Communication",
  "Time Management",
];

export const LANGUAGES: string[] = ["English", "Kannada", "Hindi"];

export const ACHIEVEMENTS: string[] = [
  "Co-founder of DeepFish AI LLP, DPIIT-recognised Startup India venture.",
  "Awarded ₹2.5 lakh NewGen IEDC grant funding.",
  "Top 10 teams – MAHE Mobility Challenge 2026, MIT Bengaluru.",
  "Participated in IDE Bootcamp Edition 3, Phase I, organised by AICTE, Ministry of Education and Wadhwani Foundation.",
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: "Jawaharlal Nehru New College of Engineering (JNNCE), Shivamogga",
    degree: "B.E. Artificial Intelligence and Machine Learning",
    period: "2023–2027 (Expected)",
    score: "CGPA: 7.67",
  },
  {
    institution: "Sri Adi Chunchanagiri Independent PU College",
    degree: "PUC – PCMCS",
    period: "2021–2023",
    score: "87.83%",
  },
  {
    institution: "Sri Adichunchanagiri Composite English High School",
    degree: "10th Standard",
    period: "2020–2021",
    score: "83%",
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: "Data Analyst Internship Completion",
    issuer: "Elevate Labs",
  },
  {
    title: "Python Programming Internship Completion",
    issuer: "Vault Of Codes",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
  },
];

export const KB = [
  {
    tags: [
      "who",
      "vinay",
      "about",
      "himself",
      "introduce",
      "person",
      "student",
      "background",
      "he",
      "location",
      "shimoga",
    ],
    content:
      "Vinay N V is a final-year B.E. student in Artificial Intelligence and Machine Learning at Jawaharlal Nehru New College of Engineering (JNNCE), Shivamogga, based in Shimoga, India. He has hands-on experience in Machine Learning, Deep Learning, Computer Vision, and Data Analysis, and is the Co-founder of DeepFish AI LLP, a DPIIT-recognised startup under Startup India.",
  },
  {
    tags: ["education", "cgpa", "grade", "marks", "score", "jnnce", "college", "school", "puc"],
    content:
      "Vinay N V is pursuing B.E. in Artificial Intelligence and Machine Learning at JNNCE, Shivamogga (2023–2027 Expected) with a CGPA of 7.67. Earlier, he scored 87.83% in PUC (PCMCS, 2021–2023) at Sri Adi Chunchanagiri Independent PU College and 83% in 10th Standard (2020–2021) at Sri Adichunchanagiri Composite English High School.",
  },
  {
    tags: ["project", "deepfish", "fish", "yolo", "cnn", "opencv", "startup", "dpiit", "msme"],
    content:
      "DeepFish AI is a real-time fish species identification solution co-developed under DeepFish AI LLP, recognised through DPIIT Startup India and MSME registration. It uses a YOLOv8 detection and CNN classification pipeline with real-time OpenCV inference, achieving 93% detection performance.",
  },
  {
    tags: [
      "project",
      "safeteen",
      "teen",
      "safety",
      "flutter",
      "kotlin",
      "mobilefacenet",
      "tflite",
      "accessibility",
      "liveness",
    ],
    content:
      "SAFETEEN is an AI-powered teen safety and social media addiction prevention ecosystem built with Flutter, Dart, Python, TensorFlow Lite, Google ML Kit, Kotlin, and Android Accessibility Service. It features facial detection, blink-based liveness verification, apparent-age estimation, MobileFaceNet 192-dimensional embeddings for multi-child profile identification, parent-authorised PIN access, screen-time tracking, and configurable app time limits.",
  },
  {
    tags: ["project", "microsleep", "drowsiness", "driver", "mediapipe", "ear", "fatigue", "cv"],
    content:
      "AI-Powered Microsleep Detection is a mini project built with Python, OpenCV, MediaPipe, and Computer Vision. It is a real-time driver drowsiness monitoring system using computer vision, facial landmark analysis, and Eye Aspect Ratio (EAR)-based analysis to detect prolonged eye closure and generate real-time alerts when microsleep or fatigue indicators are detected.",
  },
  {
    tags: ["project", "cellroute", "v2x", "routing", "bangalore", "graph", "cellular", "gnn"],
    content:
      "CellRoute AI is a cellular-aware intelligent routing engine for reliable Vehicle-to-Everything (V2X) communication across Bangalore built using Graph Neural Networks, V2X, and Travel-Time Simulation. It optimises vehicle paths using real-time cellular connectivity, signal attenuation, and travel-time metrics through graph neural routing pipelines and large-scale travel-time simulation.",
  },
  {
    tags: ["experience", "internship", "work", "elevate", "infosys", "springboard", "acm", "treasurer"],
    content:
      "Vinay N V's experience includes Data Analyst Intern at Elevate Labs (February 2026 – March 2026), processing 1,500+ records with Excel, SQL, and Python and building Power BI dashboards; AI Intern at Infosys Springboard Virtual Internship 6.0 (October 2025 – December 2025) building and testing ML solutions with NumPy, Pandas, and Scikit-learn; and Treasurer at ACM Student Chapter – JNNCE (2026 – Present).",
  },
  {
    tags: ["skills", "tech", "stack", "programming", "python", "flutter", "docker", "languages", "soft"],
    content:
      "Vinay's skills span Programming (Python, C, SQL, Dart, Kotlin, Java Basics), AI/ML (Machine Learning, Deep Learning, NLP, Computer Vision, Generative AI, Agentic AI), Libraries (TensorFlow, YOLOv8, OpenCV, MediaPipe, NumPy, Pandas), Data Analytics (Data Analysis, Power BI, Microsoft Excel, MySQL), App/Web/Deployment (Flutter, React, Streamlit, Docker, Kubernetes), Tools (Git, GitHub, Jupyter Notebook, Google Colab, Linux, VS Code, Hugging Face), Soft Skills (Leadership, Team Collaboration, Problem Solving, Communication, Time Management), and Languages (English, Kannada, Hindi).",
  },
  {
    tags: ["achievements", "award", "grant", "iedc", "mahe", "ide", "bootcamp"],
    content:
      "Vinay's achievements include co-founding DeepFish AI LLP (DPIIT-recognised Startup India venture), receiving a ₹2.5 lakh NewGen IEDC grant funding award, reaching Top 10 teams in the MAHE Mobility Challenge 2026 at MIT Bengaluru, and participating in IDE Bootcamp Edition 3 Phase I organised by AICTE, Ministry of Education, and Wadhwani Foundation.",
  },
  {
    tags: ["certifications", "certificate", "elevate", "vault", "ibm", "skillsbuild"],
    content:
      "Vinay's certifications are Data Analyst Internship Completion from Elevate Labs, Python Programming Internship Completion from Vault Of Codes, and Artificial Intelligence Fundamentals from IBM SkillsBuild.",
  },
  {
    tags: ["contact", "email", "phone", "linkedin", "github", "reach", "hire"],
    content:
      "You can contact Vinay N V via email at nv.vinay2005@gmail.com or phone at +91 9019943491. He is based in Shimoga, India, with profiles at linkedin.com/in/vinay-nv-aiml and github.com/nvvinay.",
  },
];
