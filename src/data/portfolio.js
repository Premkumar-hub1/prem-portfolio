export const PORTFOLIO_DATA = {
  personal: {
    brand: 'PREM.',
    name: 'PREM',
    fullName: 'Prem Kumar',
    greeting: "HELLO, I'M PREM",
    title: 'AI/ML Developer | CSE (AI & ML) Student',
    location: 'Delhi / Solan, India',
    heroHeadingLead: 'Building',
    heroHeadingAccent: 'Intelligent',
    heroHeadingTail: 'Solutions Through Code.',
    typingTitles: [
      'AI/ML Developer',
      'Computer Science Student',
      'Problem Solver',
      'Machine Learning Enthusiast',
    ],
    heroDescription:
      'Passionate about building intelligent applications, solving challenging problems, and exploring the possibilities of technology.',
    introduction:
      "I'm Prem, a Computer Science student passionate about Artificial Intelligence, Machine Learning, and building meaningful software solutions. I enjoy solving complex problems, exploring emerging technologies, and transforming ideas into practical applications. I'm continuously learning, experimenting, and developing my skills to create technology that makes a difference.",
    tagline:
      'AI/ML Developer & CSE (AI & ML) Student crafting intelligent, practical software.',
    university: 'Jaypee University of Information Technology, Solan',
    cgpa: '8.39',
    cgpaScale: '8.39/10',
    dsaCount: 300,
    dsaLabel: '300+ Problems Solved',
    resumeUrl: '/Prem_Kumar_Resume.pdf',
    resumeFileName: 'Prem_Kumar_Resume.pdf',
  },

  socials: {
    github: {
      label: 'GitHub',
      username: 'Premkumar-hub1',
      url: 'https://github.com/Premkumar-hub1',
    },
    linkedin: {
      label: 'LinkedIn',
      username: 'prem-kumar-cse',
      url: 'https://www.linkedin.com/in/prem-kumar-cse/',
    },
    leetcode: {
      label: 'LeetCode',
      username: 'Astroprem',
      url: 'https://leetcode.com/u/Astroprem/',
    },
    email: {
      label: 'Email',
      address: 'prem22082006@gmail.com',
      mailto: 'mailto:prem22082006@gmail.com',
    },
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: '01 / ABOUT',
    headingLead: 'Beyond The',
    headingAccent: 'Code.',
    paragraphs: [
      "I'm a Computer Science student specializing in Artificial Intelligence and Machine Learning at Jaypee University of Information Technology, Solan. I enjoy understanding how technology works and applying that knowledge to build practical, data-driven solutions.",
      'Alongside exploring AI/ML, astronomical data pipelines, and physics simulations, I consistently practice Data Structures and Algorithms to strengthen my problem-solving abilities.',
      'I believe in learning by building, experimenting with emerging technologies, and continuously improving my engineering skills.',
    ],
    interests: [
      'Astronomy',
      'Astrophotography',
      'Machine Learning',
      'Space Technology',
    ],
    highlights: [
      {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        description:
          'Building predictive pipelines, cosine-similarity recommendation systems, and feature engineering workflows with Python and Scikit-Learn.',
      },
      {
        id: 'problem-solving',
        title: 'Problem Solving',
        description:
          'Sharpening algorithmic thinking and data structure fluency across 300+ solved coding challenges.',
      },
      {
        id: 'software-dev',
        title: 'Software Development',
        description:
          'Translating ideas into deployed web apps, interactive physics simulations, and hackathon prototypes.',
      },
    ],
  },

  education: {
    eyebrow: '02 / EDUCATION',
    headingLead: 'Academic',
    headingAccent: 'Foundation.',
    entries: [
      {
        id: 'juit-btech',
        institution: 'Jaypee University of Information Technology, Solan',
        program:
          'B.Tech in Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
        period: '2025 – 2029',
        cgpa: '8.39/10',
        status: 'Currently pursuing undergraduate studies',
        focusAreas: [
          'Artificial Intelligence & Machine Learning',
          'Data Structures & Algorithms',
          'Software Engineering',
        ],
      },
    ],
  },

  skills: {
    eyebrow: '03 / SKILLS',
    headingLead: 'Technical',
    headingAccent: 'Arsenal.',
    categories: [
      {
        id: 'programming',
        title: 'Programming',
        items: [
          { name: 'C', iconKey: 'c' },
          { name: 'C++', iconKey: 'cpp' },
          { name: 'Python', iconKey: 'python' },
        ],
      },
      {
        id: 'frontend',
        title: 'Frontend',
        items: [
          { name: 'HTML', iconKey: 'html' },
          { name: 'CSS', iconKey: 'css' },
          { name: 'React', iconKey: 'react' },
          { name: 'Tailwind CSS', iconKey: 'tailwind' },
        ],
      },
      {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        items: [
          { name: 'Machine Learning', iconKey: 'ml' },
          { name: 'NumPy', iconKey: 'numpy' },
          { name: 'Pandas', iconKey: 'pandas' },
          { name: 'Matplotlib', iconKey: 'matplotlib' },
          { name: 'Scikit-Learn', iconKey: 'sklearn' },
        ],
      },
      {
        id: 'tools',
        title: 'Developer Tools',
        items: [
          { name: 'Git', iconKey: 'git' },
          { name: 'GitHub', iconKey: 'github' },
          { name: 'Streamlit', iconKey: 'streamlit' },
          { name: 'VS Code', iconKey: 'vscode' },
          { name: 'Jupyter Notebook', iconKey: 'jupyter' },
          { name: 'Google Colab', iconKey: 'colab' },
        ],
      },
    ],
  },

  projects: {
    eyebrow: '04 / PROJECTS',
    headingLead: "Things I've",
    headingAccent: 'Built.',
    items: [
      {
        id: 'movie-recommendation-system',
        title: 'Movie Recommendation System',
        category: 'Deployed ML Web App',
        statusBadge: 'Live Deployment',
        featured: true,
        visualType: 'movie',
        description:
          'A content-based movie recommendation system built with Python and Scikit-Learn using cosine similarity for personalized suggestions and TMDB API integration for dynamic movie posters, deployed via Streamlit.',
        highlights: [
          'Implemented cosine similarity for personalized movie recommendations',
          'Integrated TMDB API to dynamically fetch and display movie posters',
          'Deployed with Streamlit, Git, and GitHub',
        ],
        liveDemoUrl:
          'https://movie-recommendation-system-2gbvghj7rftycu8eziqnnh.streamlit.app/',
        githubUrl: null,
        technologies: [
          'Python',
          'Scikit-Learn',
          'Cosine Similarity',
          'TMDB API',
          'Streamlit',
          'Git & GitHub',
        ],
      },
      {
        id: 'exoplanet-detection',
        title: 'AI-Powered Exoplanet Detection',
        category: 'Astronomical ML Pipeline',
        statusBadge: 'Ongoing',
        featured: false,
        visualType: 'exoplanet',
        description:
          'Developing a machine learning pipeline to identify exoplanet transit signals from noisy astronomical data through dataset preprocessing, feature engineering, and collaborative AI research.',
        highlights: [
          'Working with noisy astronomical transit time-series datasets',
          'Applying preprocessing and feature engineering techniques',
          'Collaborating in a team on AI solutions for astronomical research',
        ],
        liveDemoUrl: null,
        githubUrl: null,
        technologies: ['Python', 'Machine Learning', 'Feature Engineering', 'NumPy', 'Pandas'],
      },
      {
        id: 'satellite-orbit-simulator',
        title: 'Satellite Orbit Simulator',
        category: 'Physics Simulation',
        statusBadge: 'Simulation',
        featured: false,
        visualType: 'orbit',
        description:
          'Simulated satellite orbital motion using Newtonian physics with Python-based trajectory visualizations and interactive controls for simulation parameters.',
        highlights: [
          'Modeled Newtonian gravitational orbital mechanics',
          'Visualized orbital trajectories and motion parameters in Python',
          'Implemented interactive controls for simulation parameters',
        ],
        liveDemoUrl: null,
        githubUrl: null,
        technologies: ['Python', 'Newtonian Physics', 'Matplotlib', 'NumPy'],
      },
      {
        id: 'drug-detection-website',
        title: 'Drug Detection Website',
        category: 'Neurosol Hackathon 2026',
        statusBadge: 'Hackathon Project',
        featured: false,
        visualType: 'hackathon',
        description:
          'Developed a web-based solution for early drug detection during Neurosol Hackathon 2026, collaborating in a team to design, build, and present the solution.',
        highlights: [
          'Built a web-based early drug detection workflow under hackathon constraints',
          'Collaborated with a team to design and present the final solution',
        ],
        liveDemoUrl: null,
        githubUrl: null,
        technologies: ['Web Development', 'Team Collaboration', 'Hackathon Prototype'],
      },
    ],
  },

  achievements: {
    eyebrow: '05 / ACHIEVEMENTS',
    headingLead: 'Milestones &',
    headingAccent: 'Achievements.',
    mainStat: {
      value: 300,
      suffix: '+',
      title: 'DSA Problems Solved',
      description:
        'Consistently practicing Data Structures and Algorithms across LeetCode and other coding platforms to strengthen problem-solving and algorithmic thinking.',
    },
    highlights: [
      {
        title: 'Neurosol Hackathon 2026',
        subtitle: 'Participant & Builder',
        description:
          'Collaborated in a team to design, build, and present a web-based early drug detection solution.',
      },
      {
        title: 'Deployed ML Web App',
        subtitle: 'Streamlit Production Release',
        description:
          'Built and deployed a live content-based Movie Recommendation System powered by Scikit-Learn and TMDB API.',
      },
    ],
  },

  contact: {
    eyebrow: '06 / CONTACT',
    headingLead: "Let's",
    headingAccent: 'Connect.',
    description:
      "Have an opportunity, an interesting idea, or want to discuss AI/ML or space tech? I'd love to connect and explore possibilities.",
  },
};
