import profilePic from "../assets/hero.png";

export const personalInfo = {
  name: "Shahid Khan",
  title: "Full Stack Developer",
  tagline:
    "A full-stack developer who creates scalable apps with clean UIs and powerful backends",
  description:
    "Blending logic with creativity, I turn ideas into full-stack solutions that are both impactful and enjoyable to use.",
  email: "shahidkhann.395@gmail.com",
  phone: "+91 9769068275",
  location: "Mumbai, India",
  // profileImage: "https://images.pexels.com/photos/3776932/pexels-photo-3776932.jpeg?auto=compress&cs=tinysrgb&w=800"
  profileImage: profilePic,
};

export const skills = {
  languages: [
    { name: "JavaScript (ES6+)", level: 95 },
    { name: "Python", level: 98 },
    { name: "Java", level: 92 },
    { name: "C", level: 92 },
    { name: "Dart", level: 92 },
    { name: "TypeScript", level: 92 },
    { name: "SQL", level: 92 },
  ],
  frontend: [
    { name: "React.js", level: 95 },
    { name: "Flutter", level: 90 },
    { name: "JavaScript (ES6+)", level: 95 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Redux Toolkit", level: 85 },
    { name: "Vite", level: 88 },
    { name: "Material UI", level: 80 },
    { name: "Bootstrap", level: 85 },
    { name: "ShadCN", level: 82 },
  ],
  backend: [
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 78 },
    { name: "RESTful APIs", level: 85 },
  ],
  databases: [
    { name: "MongoDB", level: 75 },
    { name: "MySQL", level: 70 },
    { name: "PostgreSQL", level: 75 },
    { name: "Firebase", level: 80 },
    { name: "Supabase", level: 80 },
  ],
  tools: [
    { name: "Git", level: 90 },
    { name: "GitHub", level: 90 },
    { name: "Thunder Client", level: 70 },
    { name: "Docker", level: 75 },
    { name: "Postman", level: 85 },
    { name: "Linux", level: 80 },
    
  ],
  other: [
    { name: "JWT Auth", level: 80 },
    { name: "Responsive Design", level: 95 },
    { name: "Problem Solving", level: 90 },
    { name: "Android Studio", level: 80 },
    { name: "Vs code", level: 80 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "AI Resume Analyzer",
    description:
      "AI-powered Resume Analyzer with React, React Router, and Puter.js! Implement seamless auth, upload and store resumes, and match candidates to jobs using smart AI evaluations",
    image:
      "https://s3-us-west-2.amazonaws.com/speedybrandimages/tmp_371b9e3b-80fc-4908-9643-a780e256a959.webp",
    technologies: ["React.js", "Redux", "Tailwind CSS", "Puter.js",],
    liveUrl: "https://ai-resume-analyzer-zeta-amber.vercel.app/",
    githubUrl: "https://github.com/shahidk3/Ai-Resume-Analyzer",
    featured: true,
  },
  {
    id: 2,
    title: "AI for Interview Prep",
    description:
      "A MERN app where authenticated users can: generate AI-powered interview questions (per role/level/topic) create/manage interview sessions (multiple rounds, assign questions) view question breakdowns (difficulty, topics, hints, model answer) track session history and analytics",
    image:
      "https://kanerika.com/wp-content/uploads/2024/08/ai-in-robotics-1.png",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind.css"],
    githubUrl: "https://github.com/shahidk3/InterviewPrepAI",
    featured: true,
  },
  {
    id: 3,
    title: "Expense Tracker",
    description:
      "A simple and responsive MERN stack web app to track income & expenses, view charts, and manage budgets.",
    image:
      "https://www.bootcamp.lejhro.com/images/resources/r-ps/r-ps-2/r-ps-2-4/r-ps-2-4-a_explore-how-budgeting-apps-leverage-ai-to-track-and-categorize-expenses.webp",
    technologies:  ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind.css"]
    ,
    githubUrl: "https://github.com/shahidk3/Expense-Tracker",
    featured: false,
  },
  {
    id: 4,
    title: "Scentivia",
    description:
      "An Ecommerce Perfume Selling Store Website based on Frontend",
    image:
      "https://alhajisperfumes.com/cdn/shop/articles/5470x3650_2.jpg?v=1676224203&width=1100",
    technologies: [
      "React.js",
      "Tailwind CSS",
    ],
    liveUrl:
      "https://scentivia.vercel.app/",
    githubUrl: "https://github.com/shahidk3/Scentivia",
    featured: true,
  },
  {
    id: 5,
    title: "Gaming Website",
    description:
      "A Dynamic and 3d Gaming website for Gaming Companies",
    image:
      "https://www.pcgamesn.com/wp-content/sites/pcgamesn/2022/04/valorant-characters-viper.jpg",
    technologies: [
      "React.js",
      "Redux",
      "MaterialUI",
      "Tailwind CSS",
      "Javascript",
      "3d Animations"   
    ],
    liveUrl: "https://gaming-website-ten-alpha.vercel.app/",
    githubUrl: "https://github.com/shahidk3/Gaming-Website",
    featured: true,
  },
  {
    id: 6,
    title: "Modern Bank",
    description:
      "A Frontend based website that is Dynamic and clean for Banks",
    image:
      "https://www.bitsathy.ac.in/wp-content/uploads/Banking-1-FREDDY-CHRIS-2.jpg",
    technologies: [
      "React.js",
      "Redux",
      "React Router",
      "MaterialUI",
      "Tailwind CSS",
    ],
    liveUrl: "https://modern-bank-website-one.vercel.app/",
    githubUrl: "https://github.com/shahidk3/Modern-Bank-Website",
    featured: false,
  },
  {
    id: 7,
    title: "AI Image generator",
    description:
      "A Full stack webstie that uses Ai to generate Image",
    image:
      "https://www.piclumen.com/wp-content/uploads/2024/10/piclumen-marquee-06.webp",
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Ai Integration",
      "RestAPI",
    ],
    liveUrl: "https://ai-image-generator-ruddy-gamma.vercel.app/",
    githubUrl: "https://github.com/shahidk3/Ai-image-Generator",
    featured: false,
  },
  {
    id: 7,
    title: "Editon",
    description:
      "An Portfolio Webstie for an Video Editing Agency",
    image: "https://www.vocso.com/blog/wp-content/uploads/2022/08/free-video-editing-software.jpg",
    technologies: [
      "React.js",
      "Tailwind.css",
      "ReactRouter",
    ],
    liveUrl: "https://editon.vercel.app/",
    githubUrl: "https://github.com/shahidk3/Editon",
    featured: false,
  },
];

export const experiences = [
  {
    id: 1,
    title: "Freelancer",
    company: "Web developer & graphic designer",
    type: "Freelancer",
    responsibilities: [
      "Built responsive Portfolio Websites",
      "Built Responsive and dynamic website for a startup",
      "Worked with a team as a graphic designer",
      "Edited Videos and thumbnail for a Youtube Channel",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "JavaScript",
      "REST APIs",
      "Adobe Premier pro",
      "Adobe After effects",
      "Adobe PhotoShop",
      "REST APIs",
    ],
  },
  // {
  //   id: 2,
  //   title: "Software Engineer Virtual Experience",
  //   company: "JP Morgan Chase & Co.",
  //   duration: "April 2024",
  //   type: "Virtual Experience",
  //   location: "Virtual",
  //   responsibilities: [
  //     "Completed real-world tasks simulating JP Morgan's tech environment and workflows",
  //     "Built a stock price data visualization module using React and modern charting libraries",
  //     "Implemented financial data processing algorithms with performance optimization",
  //     "Worked with large datasets and created interactive dashboards for financial analysis",
  //     "Gained exposure to enterprise-level software development practices and methodologies"
  //   ],
  //   technologies: ["React", "JavaScript", "Data Visualization", "Financial APIs", "Chart.js"]
  // }
];

export const education = [
  {
    id: 1,
    institution: "Mithibai College",
    degree: "BSc in Computer Science",
    duration: "2022 - 2025",
    description:
      "Specialized in software development, database management, and web technologies.",
  },
  {
    id: 2,
    institution: "Mithibai College",
    degree: "Higher Secondary Education",
    duration: "2021 - 2022",
    description:
      "Built a strong foundation in Science, communication, and teamwork through academics and extracurriculars.",
  },
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/shahidk3",
    icon: "Github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/shahid-khan-64182525b",
    icon: "Linkedin",
  },
  {
    name: "Mail",
    url: "https://mail.google.com/mail/?view=cm&amp;to=shahidkhann.395@gmail.com",
    icon: "Mail",
  },
];
