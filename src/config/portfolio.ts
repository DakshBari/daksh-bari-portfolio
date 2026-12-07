export interface SocialLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  email: string;
  resumeUrl: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface ProjectScreenshot {
  label: string;
  caption: string;
  src: string;
  fit?: 'cover' | 'contain';
  tone?: 'dark' | 'light';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  features: string[];
  techStack: string[];
  liveUrl: string | null;
  githubUrl: string;
  architectureNote: string;
  screenshots: ProjectScreenshot[];
}

export interface InterestArea {
  id: string;
  title: string;
  description: string;
  focusAreas: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface GitHubRepoCard {
  name: string;
  description: string;
  language: string;
  url: string;
  liveUrl?: string;
}

export const PORTFOLIO_CONFIG = {
  profile: {
    fullName: 'Daksh Hemendra Bari',
    shortName: 'Daksh Bari',
    monogram: 'DB',
    intro: "Hi, I'm Daksh Bari.",
    headline: 'Engineering ideas into real-world solutions.',
    supportingRoles: [
      'Software Engineer',
      'Full-Stack Developer',
      'AI/ML Enthusiast',
    ],
    description:
      "I'm a Computer Engineering student at SPIT Mumbai who enjoys building scalable applications, exploring intelligent systems, and turning ideas into functional products.",
    portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-11-20_at_12.13.13_609215e3.jpeg',
    portraitAlt: 'Portrait photograph of Daksh Hemendra Bari',
    institution: 'Sardar Patel Institute of Technology, Mumbai',
    graduationYear: '2027',
    location: 'Mumbai, India',
  },
  socials: {
    github: 'https://github.com/DakshBari',
    linkedin: 'https://www.linkedin.com/in/daksh-bari-131172396/',
    leetcode: 'https://leetcode.com/u/dakshb2211/',
    email: 'dakshb2211@gmail.com',
    // Set this to a hosted PDF URL (e.g. '/resume.pdf' or Google Drive link) when ready.
    resumeUrl: '',
  } satisfies SocialLinks,
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Interests', href: '#interests' },
    { label: 'Contact', href: '#contact' },
  ],
  about: {
    heading: 'Building real software at the intersection of engineering and intelligence.',
    paragraphs: [
      "I'm Daksh Hemendra Bari, a final-year Computer Engineering student at Sardar Patel Institute of Technology, Mumbai.",
      'I enjoy working at the intersection of software engineering, intelligent systems, and product development.',
      'My interests range from building full-stack applications and AI-powered platforms to exploring scalable system architecture and backend engineering.',
      'I believe the best way to learn technology is to build something real, solve practical problems, and continuously improve.',
    ],
    highlights: [
      {
        title: 'Computer Engineering — SPIT Mumbai',
        detail: 'B.Tech candidate (2023–2027), grounding software work in core systems, algorithms, and architecture.',
      },
      {
        title: 'Product-focused Development',
        detail: 'Shipping full-stack web applications from database design and REST APIs to deployed user experiences.',
      },
      {
        title: 'Applied AI & Machine Learning',
        detail: 'Applying deep learning, computer vision, and generative AI APIs inside practical user-facing products.',
      },
    ],
  },
  skillCategories: [
    {
      id: 'languages',
      label: 'Programming Languages',
      description: 'Core languages used across backend services, web apps, and machine learning workflows.',
      items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      id: 'frontend',
      label: 'Frontend Development',
      description: 'Modern component architecture, semantic markup, and responsive styling systems.',
      items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      label: 'Backend Development',
      description: 'Designing structured REST services, authentication layers, and server business logic.',
      items: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs'],
    },
    {
      id: 'databases',
      label: 'Databases',
      description: 'Relational and document data modeling for transactional and analytical workloads.',
      items: ['MongoDB', 'PostgreSQL', 'MySQL'],
    },
    {
      id: 'ai-ml',
      label: 'AI / Machine Learning',
      description: 'Training computer vision models, analyzing tabular data, and integrating generative AI APIs.',
      items: [
        'PyTorch',
        'TensorFlow',
        'Scikit-learn',
        'NumPy',
        'Pandas',
        'OpenCV',
        'Gradio',
        'Gemini API',
      ],
    },
    {
      id: 'core-cs',
      label: 'Core Computer Science',
      description: 'Foundational computer engineering principles guiding reliable software design.',
      items: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Operating Systems',
        'Computer Networks',
        'System Design',
      ],
    },
    {
      id: 'tools',
      label: 'Tools & Technologies',
      description: 'Everyday developer environment for version control, API verification, and cloud deployment.',
      items: ['Git', 'GitHub', 'Postman', 'Render', 'VS Code'],
    },
  ] satisfies SkillCategory[],
  projects: [
    {
      id: 'fitquest',
      index: '01',
      title: 'FitQuest',
      subtitle: 'AI Nutrition & Social Fitness Platform',
      category: 'Full-Stack Development · AI Integration',
      description:
        'A full-stack fitness platform that combines AI-powered nutrition tracking, fitness analytics, and social accountability.',
      features: [
        'AI-based food and nutrition logging using Gemini.',
        'Automatic calorie and macronutrient estimation.',
        'Seven-day fitness analytics.',
        'Friend requests and social activity tracking.',
        'Daily fitness comparisons.',
        'Run tracking using Leaflet maps.',
        'Google OAuth authentication.',
      ],
      techStack: [
        'React',
        'TypeScript',
        'Node.js',
        'Express',
        'MongoDB',
        'Gemini API',
        'Leaflet',
      ],
      liveUrl: 'https://fitquest-tj30.onrender.com',
      githubUrl: 'https://github.com/DakshBari/FitQuest',
      architectureNote:
        'TypeScript client and Express REST backend backed by MongoDB, integrating Google OAuth, Leaflet route mapping, and Gemini structured nutrition inference.',
      screenshots: [
        {
          label: 'Dashboard',
          caption: 'Unified overview of nutrition goals, workout history, territory map, hydration, and AI Coach.',
          src: '/assets/projects/fitquest_dashboard.png',
          fit: 'contain',
          tone: 'dark',
        },
        {
          label: 'The Kitchen',
          caption: 'Meal database search, saved favorites, daily food log, and hydration tracking.',
          src: '/assets/projects/fitquest_kitchen.png',
          fit: 'contain',
          tone: 'dark',
        },
        {
          label: 'Fuel Gauge',
          caption: 'Daily meal breakdown with protein, carbohydrate, fat, and energy progress gauges.',
          src: '/assets/aistudio/image_d64cfa91.png',
          fit: 'contain',
          tone: 'dark',
        },
        {
          label: 'World Map',
          caption: 'Leaflet OpenStreetMap route exploration and territory capture across Mumbai.',
          src: '/assets/projects/fitquest_worldmap.png',
          fit: 'contain',
          tone: 'dark',
        },
      ],
    },
    {
      id: 'finsync',
      index: '02',
      title: 'FinSync',
      subtitle: 'Unified Finance & Virtual Stock Trading',
      category: 'FinTech · Full-Stack Development',
      description:
        'A unified financial management and virtual stock trading platform that brings expense tracking, portfolio management, and market analysis together.',
      features: [
        'Expense tracking and budgeting.',
        'Financial dashboards.',
        'Stock analysis and market data integration.',
        'Virtual stock trading.',
        'Portfolio management.',
        'JWT authentication.',
        'AI-powered financial assistance using Gemini.',
      ],
      techStack: [
        'React',
        'Node.js',
        'Express',
        'MongoDB',
        'JWT',
        'Gemini API',
        'Yahoo Finance API',
      ],
      liveUrl: 'https://finsync-w6ce.onrender.com',
      githubUrl: 'https://github.com/DakshBari/finsync',
      architectureNote:
        'JWT-secured Express API orchestrating expense ledgers, Yahoo Finance market feeds, virtual order execution, and Gemini-assisted portfolio insights.',
      screenshots: [
        {
          label: 'Stock Analysis',
          caption: 'NSE equity lookup and interactive historical price chart for Infosys (INFY).',
          src: '/assets/projects/finsync_stock_analysis.png',
          fit: 'contain',
          tone: 'light',
        },
        {
          label: 'AI Insights',
          caption: 'Gemini-powered investment analysis summarizing financial health, key factors, and risks.',
          src: '/assets/projects/finsync_ai_insights.png',
          fit: 'contain',
          tone: 'light',
        },
        {
          label: 'Suggestions',
          caption: 'Personalized investment suggestions calibrated to income, expenses, and savings rate.',
          src: '/assets/projects/finsync_stock_suggestions.png',
          fit: 'contain',
          tone: 'light',
        },
        {
          label: 'Paper Trading',
          caption: 'Virtual portfolio holdings, wallet balance, and live profit/loss tracking.',
          src: '/assets/projects/finsync_portfolio_clean.png',
          fit: 'contain',
          tone: 'light',
        },
        {
          label: 'Candlestick',
          caption: 'Multi-timeframe candlestick market chart and simulated market/limit order execution.',
          src: '/assets/projects/finsync_candlestick_clean.png',
          fit: 'contain',
          tone: 'light',
        },
      ],
    },
    {
      id: 'agrovision',
      index: '03',
      title: 'Plant Disease Classification',
      subtitle: 'AgroVision · Explainable Crop Diagnostics',
      category: 'Machine Learning · Computer Vision',
      description:
        'An image-based plant disease classification system built using deep learning to identify plant diseases across multiple crop categories.',
      features: [
        'MobileNetV2-based image classification.',
        '38 crop disease classes.',
        'PyTorch-based model development.',
        'Grad-CAM visualisation for model interpretability.',
        'OpenCV image processing.',
        'Gradio-based interface.',
        'Disease-specific recommendations.',
      ],
      techStack: [
        'Python',
        'PyTorch',
        'MobileNetV2',
        'OpenCV',
        'Grad-CAM',
        'Gradio',
      ],
      liveUrl: null,
      githubUrl: 'https://github.com/DakshBari/AgroVision',
      architectureNote:
        'PyTorch MobileNetV2 classifier trained across 38 crop disease classes with OpenCV preprocessing, Grad-CAM spatial attribution maps, and an interactive Gradio web interface.',
      screenshots: [
        {
          label: 'Grad-CAM Prototype',
          caption: 'Gradio diagnostics showing crop leaf input, Grad-CAM visual heatmap overlay, and organic treatment steps.',
          src: '/assets/aistudio/image_ea0c75ac.png',
          fit: 'cover',
        },
      ],
    },
  ] satisfies ProjectItem[],
  interests: [
    {
      id: 'software-engineering',
      title: 'Software Engineering',
      description:
        'Building scalable applications, backend systems, APIs, databases, and exploring system design.',
      focusAreas: [
        'RESTful & Full-Stack Architecture',
        'Relational & Document Data Modeling',
        'Scalable System Design Fundamentals',
      ],
    },
    {
      id: 'ai-ml',
      title: 'Artificial Intelligence & Machine Learning',
      description:
        'Deep Learning, Computer Vision, intelligent applications, and AI-powered product development.',
      focusAreas: [
        'Convolutional Architectures & Model Interpretability',
        'Computer Vision Pipelines with PyTorch & OpenCV',
        'Applied Generative AI Product Integration',
      ],
    },
  ] satisfies InterestArea[],
  timeline: [
    {
      id: 'spit-btech',
      period: '2023–2027',
      title: 'B.Tech in Computer Engineering',
      subtitle: 'Sardar Patel Institute of Technology, Mumbai',
      description:
        'Pursuing undergraduate Computer Engineering with coursework across data structures, algorithms, operating systems, DBMS, and computer networks.',
    },
    {
      id: 'fullstack-dev',
      period: 'Full-Stack Development',
      title: 'Building & Deploying Practical Web Applications',
      subtitle: 'React · TypeScript · Node.js · Express · MongoDB',
      description:
        'Designed and shipped full-stack products including FitQuest and FinSync with authentication, third-party APIs, and live cloud deployments on Render.',
    },
    {
      id: 'aiml-exploration',
      period: 'AI / ML Exploration',
      title: 'Developing Deep-Learning Computer Vision Projects',
      subtitle: 'PyTorch · MobileNetV2 · OpenCV · Grad-CAM',
      description:
        'Built explainable plant disease classification across 38 crop disease classes and integrated Gemini API capabilities into consumer-facing web applications.',
    },
    {
      id: 'tech-exploration',
      period: 'Technical Exploration',
      title: 'System Design & Backend Architecture',
      subtitle: 'Continuous Engineering Growth',
      description:
        'Expanding technical depth beyond web stacks by studying database internals, API reliability, and scalable distributed system design.',
    },
  ] satisfies TimelineEntry[],
  githubShowcase: {
    heading: 'Building. Learning. Improving.',
    username: 'DakshBari',
    profileUrl: 'https://github.com/DakshBari',
    tagline:
      'Open-source repositories spanning full-stack web platforms, FinTech tooling, and PyTorch computer vision.',
    frequentTech: [
      'TypeScript',
      'React',
      'Node.js',
      'Python',
      'PyTorch',
      'MongoDB',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    repositories: [
      {
        name: 'FitQuest',
        description:
          'Full-stack AI fitness platform with Gemini nutrition logging, 7-day analytics, social comparisons, and Leaflet run tracking.',
        language: 'TypeScript · React · Express',
        url: 'https://github.com/DakshBari/FitQuest',
        liveUrl: 'https://fitquest-tj30.onrender.com',
      },
      {
        name: 'finsync',
        description:
          'Unified personal finance, expense budgeting, and virtual stock trading platform powered by Yahoo Finance and Gemini AI.',
        language: 'JavaScript · React · Node.js',
        url: 'https://github.com/DakshBari/finsync',
        liveUrl: 'https://finsync-w6ce.onrender.com',
      },
      {
        name: 'AgroVision',
        description:
          'MobileNetV2 deep learning classifier for 38 crop disease classes with OpenCV preprocessing and Grad-CAM interpretability.',
        language: 'Python · PyTorch · Gradio',
        url: 'https://github.com/DakshBari/AgroVision',
      },
    ] satisfies GitHubRepoCard[],
  },
  contact: {
    headline: "Have an idea? Let's build something meaningful.",
    description:
      "I'm always interested in discussing interesting projects, software engineering, AI, and opportunities to build impactful products.",
  },
};
