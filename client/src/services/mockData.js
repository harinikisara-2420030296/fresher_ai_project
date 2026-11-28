// Mock data and in-browser fallback engine for Fresher.AI
// Activates seamlessly when backend microservices are offline (e.g. on Vercel deployment)

export const DEFAULT_USER = {
  _id: 'demo_user_harini_123',
  firebaseUid: 'demo_user_harini_123',
  name: 'Kisara Harini',
  email: 'harini.kisara@college.edu',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  coins: 3590,
  resume: {
    fileName: 'Harini_Kisara_Resume.pdf',
    text: 'Kisara Harini. Computer Science and Engineering student proficient in JavaScript, TypeScript, React.js, Node.js, Express, MongoDB, and Redis. Built multi-agent AI systems and high-throughput REST APIs.',
    uploadedAt: new Date().toISOString()
  }
};

export const getFallbackRoadmap = (role = 'Frontend Dev', salaryLPA = '10 LPA') => {
  const isFrontend = /front|react|ui|web|javascript/i.test(role);
  const isMl = /ml|ai|machine|data|python/i.test(role);
  const isFullstack = /full|mern|mean/i.test(role);

  let title = `${role} Mastery Roadmap`;
  let modules = [];

  if (isFrontend) {
    title = 'Frontend Development Roadmap';
    modules = [
      {
        order: 1,
        title: 'Introduction To HTML',
        durationMonths: 1,
        difficulty: 'Easy',
        description: 'Master modern semantic HTML5 elements, accessibility principles (ARIA), and SEO-friendly document structuring.',
        topics: ['Semantic Tags', 'Forms & Validations', 'Accessibility (ARIA)', 'SEO Fundamentals'],
        resources: ['MDN HTML Guide', 'freeCodeCamp Responsive Web Design']
      },
      {
        order: 2,
        title: 'CSS Fundamentals & Modern Layouts',
        durationMonths: 2,
        difficulty: 'Easy',
        description: 'Learn modern styling, CSS Grid, Flexbox, responsive layouts, animations, and Tailwind CSS.',
        topics: ['Box Model', 'Flexbox & CSS Grid', 'Tailwind CSS', 'Media Queries & Animations'],
        resources: ['CSS-Tricks Flexbox Guide', 'Tailwind CSS Official Docs']
      },
      {
        order: 3,
        title: 'JavaScript Basics & Core Concepts',
        durationMonths: 2,
        difficulty: 'Easy',
        description: 'Deep dive into JavaScript syntax, ES6+ features, scope, closures, prototypes, and data structures.',
        topics: ['ES6 Syntax & Destructuring', 'Arrow Functions', 'Closures & Lexical Scopes', 'Prototypes & Classes'],
        resources: ['JavaScript.info', 'You Don\'t Know JS']
      },
      {
        order: 4,
        title: 'DOM Manipulation & Web APIs',
        durationMonths: 1,
        difficulty: 'Medium',
        description: 'Understand browser APIs, DOM events, bubbling, capturing, and high-performance dynamic DOM updates.',
        topics: ['Event Listeners & Delegation', 'DOM Traversal', 'Local & Session Storage', 'Canvas & Web APIs'],
        resources: ['MDN DOM Documentation', 'Wes Bos JS30']
      },
      {
        order: 5,
        title: 'Asynchronous JavaScript & REST APIs',
        durationMonths: 1,
        difficulty: 'Medium',
        description: 'Master asynchronous execution, Promises, async/await, event loop, and RESTful API consumption.',
        topics: ['Event Loop & Microtasks', 'Promises & Async/Await', 'Fetch & Axios', 'Error Handling'],
        resources: ['JavaScript Event Loop Explained', 'MDN Async JS']
      },
      {
        order: 6,
        title: 'React Core & Modern Hooks',
        durationMonths: 2,
        difficulty: 'Medium',
        description: 'Build single-page web applications with React 18, functional components, custom hooks, and state management.',
        topics: ['JSX & Virtual DOM', 'useState & useEffect', 'Custom Hooks', 'React Router v6'],
        resources: ['React.dev Official Documentation', 'FullStackOpen']
      },
      {
        order: 7,
        title: 'State Management & Performance',
        durationMonths: 1,
        difficulty: 'Hard',
        description: 'Scale complex UI state with Context API, Redux Toolkit, code-splitting, and memoization techniques.',
        topics: ['Context API', 'Redux Toolkit', 'useMemo & useCallback', 'Code Splitting & Lazy Loading'],
        resources: ['Redux Essentials Tutorial', 'Web.dev Performance']
      },
      {
        order: 8,
        title: 'Testing & Production Deployment',
        durationMonths: 2,
        difficulty: 'Hard',
        description: 'Test client applications with Jest & React Testing Library, and deploy to Vercel/AWS with CI/CD.',
        topics: ['Unit Testing with Jest', 'Component Testing with RTL', 'CI/CD GitHub Actions', 'Vercel Deployment'],
        resources: ['Testing Library Documentation', 'AWS S3 & CloudFront Hosting']
      }
    ];
  } else if (isMl) {
    title = 'Machine Learning & AI Engineering Roadmap';
    modules = [
      {
        order: 1,
        title: 'Python for Data Science',
        durationMonths: 2,
        difficulty: 'Easy',
        description: 'Master Python syntax, object-oriented programming, and essential data manipulation libraries.',
        topics: ['NumPy Arrays', 'Pandas DataFrames', 'Matplotlib & Seaborn', 'Data Cleaning & Preprocessing'],
        resources: ['Kaggle Python Course', 'Real Python']
      },
      {
        order: 2,
        title: 'Mathematics & Statistics for AI',
        durationMonths: 2,
        difficulty: 'Medium',
        description: 'Linear algebra, multivariate calculus, probability distributions, and hypothesis testing.',
        topics: ['Matrix Decomposition', 'Gradient Descent Calculus', 'Bayes Theorem', 'Statistical Inference'],
        resources: ['3Blue1Brown Linear Algebra', 'Khan Academy Statistics']
      },
      {
        order: 3,
        title: 'Classical Machine Learning',
        durationMonths: 2,
        difficulty: 'Medium',
        description: 'Supervised and unsupervised algorithms using Scikit-Learn with cross-validation and feature engineering.',
        topics: ['Linear & Logistic Regression', 'Decision Trees & Random Forests', 'K-Means Clustering', 'Cross Validation'],
        resources: ['Scikit-Learn Documentation', 'Coursera Machine Learning Specialization']
      },
      {
        order: 4,
        title: 'Deep Learning & Neural Networks',
        durationMonths: 3,
        difficulty: 'Hard',
        description: 'Build and train neural networks using PyTorch and TensorFlow for vision and sequence processing.',
        topics: ['Backpropagation', 'Convolutional Networks (CNN)', 'Recurrent Networks (RNN)', 'PyTorch Tensors'],
        resources: ['Fast.ai Practical Deep Learning', 'PyTorch Official Tutorials']
      },
      {
        order: 5,
        title: 'Transformers & Large Language Models',
        durationMonths: 3,
        difficulty: 'Hard',
        description: 'Understand self-attention mechanisms, HuggingFace transformers, and LLM fine-tuning techniques.',
        topics: ['Self-Attention & Transformers', 'HuggingFace Ecosystem', 'PEFT & LoRA Fine-Tuning', 'LangChain Agents'],
        resources: ['The Illustrated Transformer', 'HuggingFace NLP Course']
      },
      {
        order: 6,
        title: 'MLOps & Model Deployment',
        durationMonths: 2,
        difficulty: 'Hard',
        description: 'Deploy models as scalable REST APIs using Docker, FastAPI, and cloud monitoring tools.',
        topics: ['FastAPI Model Serving', 'Docker Containerization', 'MLflow Model Tracking', 'AWS SageMaker'],
        resources: ['Made With ML (MLOps Guide)', 'FastAPI Official Docs']
      }
    ];
  } else {
    // Default Backend / Full Stack Roadmap
    title = isFullstack ? 'Full-Stack Engineering Roadmap' : 'Backend Engineering Roadmap';
    modules = [
      {
        order: 1,
        title: 'Computer Science & Networking Fundamentals',
        durationMonths: 1,
        difficulty: 'Easy',
        description: 'Core foundations in computer networking, TCP/IP, HTTP/HTTPS protocols, and OS processes.',
        topics: ['TCP/IP & DNS', 'HTTP Methods & Status Codes', 'Processes & Threads', 'Memory Management'],
        resources: ['roadmap.sh/backend', 'CS50 Harvard Online']
      },
      {
        order: 2,
        title: 'JavaScript & Node.js Runtime',
        durationMonths: 2,
        difficulty: 'Easy',
        description: 'Master Node.js event-driven architecture, event loop, libuv, buffer, streams, and npm ecosystem.',
        topics: ['Event Loop & Worker Threads', 'File System & Streams', 'Module Systems (ESM vs CJS)', 'Error Handling'],
        resources: ['Node.js Official Documentation', 'Node.js Design Patterns']
      },
      {
        order: 3,
        title: 'RESTful API Design & Express.js',
        durationMonths: 2,
        difficulty: 'Medium',
        description: 'Build scalable REST APIs with Express, routing middleware, validation, CORS, and rate limiting.',
        topics: ['Express Middleware Architecture', 'Input Validation (Zod/Joi)', 'JWT Authentication & RBAC', 'Rate Limiting & Security'],
        resources: ['Express.js Official Docs', 'REST API Design Best Practices']
      },
      {
        order: 4,
        title: 'Relational & NoSQL Databases',
        durationMonths: 2,
        difficulty: 'Medium',
        description: 'Deep dive into MongoDB schema modeling, PostgreSQL relational joins, indexing, and transactions.',
        topics: ['MongoDB & Mongoose ODM', 'PostgreSQL & SQL Joins', 'Database Indexing & B-Trees', 'ACID Transactions'],
        resources: ['MongoDB University', 'Use The Index, Luke!']
      },
      {
        order: 5,
        title: 'Caching, Queues & Redis',
        durationMonths: 1,
        difficulty: 'Medium',
        description: 'Implement distributed caching and asynchronous background job workers using Redis and BullMQ.',
        topics: ['Redis In-Memory Caching', 'Pub/Sub Messaging', 'BullMQ Background Queues', 'Cache Invalidation Strategies'],
        resources: ['Redis University', 'BullMQ Documentation']
      },
      {
        order: 6,
        title: 'Microservices & Distributed Systems',
        durationMonths: 2,
        difficulty: 'Hard',
        description: 'Architect decoupled microservices with API Gateways, service discovery, and message brokers.',
        topics: ['API Gateway Pattern', 'Inter-service Communication', 'Circuit Breakers', 'Event-Driven Architecture'],
        resources: ['Microservices Patterns by Chris Richardson', 'System Design Primer']
      },
      {
        order: 7,
        title: 'Docker, Containerization & CI/CD',
        durationMonths: 1,
        difficulty: 'Hard',
        description: 'Containerize multi-service applications with Docker Compose and set up automated GitHub Actions pipelines.',
        topics: ['Dockerfile Optimization', 'Docker Compose Orchestration', 'GitHub Actions CI/CD', 'Automated Testing'],
        resources: ['Docker Official Get Started', 'GitHub Actions Documentation']
      },
      {
        order: 8,
        title: 'Cloud Deployment, Security & Monitoring',
        durationMonths: 1,
        difficulty: 'Hard',
        description: 'Deploy production applications on AWS EC2/ECS with Nginx reverse proxy, SSL certs, and Prometheus metrics.',
        topics: ['AWS EC2 & Security Groups', 'Nginx Reverse Proxy & SSL', 'Winston Logging & Datadog', 'Horizontal Scaling'],
        resources: ['AWS Free Tier Hands-On', 'Nginx Beginner\'s Guide']
      }
    ];
  }

  return {
    _id: 'roadmap_' + Date.now(),
    role,
    salaryLPA: salaryLPA || '10 LPA',
    targetSalaryLPA: salaryLPA || '10 LPA',
    title,
    difficulty: 'Intermediate',
    durationMonths: 12,
    createdAt: new Date().toISOString(),
    modules
  };
};

export const getFallbackResumeScore = (fileName = 'Harini_Kisara_Resume.pdf', candidateName = 'Kisara Harini') => {
  return {
    _id: 'analysis_' + Date.now(),
    fileName,
    candidateName,
    detectedRole: 'Full-Stack Software Engineer',
    score: 86,
    label: 'Strong',
    strengths: [
      'Solid practical foundations in React 18, Node.js, Express, and modern REST APIs',
      'Clean project architecture with microservices and containerization experience',
      'Strong demonstrated understanding of asynchronous programming and database schemas'
    ],
    weaknesses: [
      'Needs more quantifiable metrics and measurable performance numbers (e.g. % speedup, % latency reduction)',
      'Limited explicit mentions of automated CI/CD continuous deployment workflows',
      'Could expand on unit testing coverage using Jest or Vitest suites'
    ],
    missingSkills: [
      'Docker & Container Orchestration',
      'CI/CD GitHub Actions Pipelines',
      'Redis Distributed Caching',
      'Cloud Architecture (AWS / GCP)'
    ],
    recommendations: [
      'Quantify key accomplishments using Google XYZ formula (Accomplished [X], as measured by [Y], by doing [Z]).',
      'Add direct clickable links to live demo deployments and GitHub repositories for all flagship projects.',
      'Incorporate automated test suites and continuous integration status badges to demonstrate code quality.'
    ],
    breakdown: {
      atsCompatibility: 90,
      technicalSkills: 86,
      experienceImpact: 82,
      formatting: 88
    }
  };
};

export const getFallbackInterviewQuestions = (role = 'Backend Developer', type = 'technical') => {
  if (type === 'hr') {
    return [
      {
        index: 1,
        text: 'Tell me about yourself, your educational background, and what inspired you to pursue a career in software engineering.',
        category: 'Background & Passion',
        timeLimit: 60
      },
      {
        index: 2,
        text: 'Describe a challenging project where you faced a major technical roadblock. How did you diagnose the issue and overcome it?',
        category: 'Problem Solving & Resilience',
        timeLimit: 60
      },
      {
        index: 3,
        text: 'Tell me about a time you had a difference of opinion with a teammate regarding technical architecture. How did you reach a consensus?',
        category: 'Teamwork & Communication',
        timeLimit: 60
      },
      {
        index: 4,
        text: 'How do you prioritize deliverables and maintain code quality when dealing with tight deadlines and competing requirements?',
        category: 'Time Management',
        timeLimit: 60
      },
      {
        index: 5,
        text: 'Where do you see yourself professionally in the next 3 to 5 years, and what emerging technologies are you actively learning right now?',
        category: 'Career Vision',
        timeLimit: 60
      },
      {
        index: 6,
        text: 'Why are you specifically interested in this position, and what unique technical strengths do you bring to our team?',
        category: 'Culture & Motivation',
        timeLimit: 60
      }
    ];
  }

  // Technical questions tailored to role
  return [
    {
      index: 1,
      text: `Can you walk me through the end-to-end architecture and request lifecycle of a modern ${role} system?`,
      category: 'System Architecture',
      timeLimit: 60
    },
    {
      index: 2,
      text: 'How do you approach database schema design, indexing, and query optimization when handling high concurrency reads and writes?',
      category: 'Databases & Performance',
      timeLimit: 60
    },
    {
      index: 3,
      text: 'Explain how you identify, isolate, and debug an asynchronous race condition or memory leak in a production application.',
      category: 'Debugging & Reliability',
      timeLimit: 60
    },
    {
      index: 4,
      text: 'What are the architectural trade-offs between a monolithic backend and microservices? When would you choose one over the other?',
      category: 'System Design',
      timeLimit: 60
    },
    {
      index: 5,
      text: 'Describe a situation where an API endpoint was exhibiting high latency. How would you profile, diagnose, and optimize it?',
      category: 'API Optimization',
      timeLimit: 60
    },
    {
      index: 6,
      text: 'How do you implement authentication, secure session handling, and protect against security vulnerabilities like XSS, CSRF, and injection attacks?',
      category: 'Security Best Practices',
      timeLimit: 60
    }
  ];
};

export const getFallbackInterviewReport = (sessionId = 'session_demo_1', role = 'Full Stack Engineer', type = 'technical') => {
  return {
    _id: sessionId,
    reportStatus: 'ready',
    status: 'completed',
    overallScore: 88,
    role,
    type,
    candidateName: 'Kisara Harini',
    completedAt: new Date().toISOString(),
    radar: {
      correctness: 88,
      clarity: 86,
      relevance: 90,
      detail: 84,
      efficiency: 85,
      communication: 89,
      problemSolving: 91,
      creativity: 83
    },
    strengths: [
      'Clear, structured, and confident articulation of technical concepts',
      'Strong problem-solving methodology with proactive consideration of trade-offs',
      'Solid command of asynchronous system architecture, concurrency, and database indexing'
    ],
    areasToImprove: [
      'Incorporate more quantitative metrics when explaining past optimizations (e.g. latency numbers, % gains)',
      'Include mentions of distributed logging, tracing, and observability tools (e.g. Prometheus, Winston, OpenTelemetry)'
    ],
    questions: [
      {
        index: 1,
        text: `Can you walk me through the architecture and lifecycle of a modern ${role} application?`,
        answer: 'Explained client-server request cycle, middleware layers, routing, data access, and asynchronous response delivery.',
        score: 90,
        feedback: 'Excellent breadth of knowledge. Well-structured explanation covering both network and application layers.'
      },
      {
        index: 2,
        text: 'How do you approach database schema design and optimization under high concurrency?',
        answer: 'Discussed normalization vs denormalization, B-Tree indexing, compound indexes, connection pooling, and read-replica strategies.',
        score: 88,
        feedback: 'Strong grasp of indexing and scaling reads. Good mention of connection pooling.'
      },
      {
        index: 3,
        text: 'Explain how you identify, isolate, and debug an asynchronous race condition or memory leak.',
        answer: 'Outlined heap snapshots, Chrome DevTools memory profiling, logging request timestamps, and using mutex locks.',
        score: 87,
        feedback: 'Practical and methodical debugging mindset.'
      },
      {
        index: 4,
        text: 'What are the architectural trade-offs between monolithic architecture and microservices?',
        answer: 'Detailed deployment independence and fault isolation vs network latency, operational overhead, and distributed transactions.',
        score: 89,
        feedback: 'Nuanced understanding of operational complexity and when microservices are genuinely warranted.'
      },
      {
        index: 5,
        text: 'Describe how you profile and optimize an API endpoint with high response latency.',
        answer: 'Used APM profiling, identified slow database N+1 queries, added Redis caching layer, and optimized payload serialization.',
        score: 91,
        feedback: 'Outstanding practical approach with immediate impact.'
      },
      {
        index: 6,
        text: 'How do you implement authentication and protect against vulnerabilities like XSS, CSRF, and injection?',
        answer: 'Explained httpOnly secure cookies, parameterized queries, Content Security Policy headers, and rate limiting.',
        score: 86,
        feedback: 'Comprehensive security hygiene covering transport, application, and database defense in depth.'
      }
    ]
  };
};

export const getFallbackDashboardStats = () => {
  return {
    totals: 4,
    questionsSolved: 24,
    completed: 4,
    averageScore: 87,
    counts: { technical: 3, hr: 1 },
    radar: {
      technical: { correctness: 88, clarity: 86, relevance: 90, detail: 84, efficiency: 85, communication: 89, problemSolving: 91, creativity: 83 },
      hr: { correctness: 85, clarity: 90, relevance: 88, detail: 82, efficiency: 80, communication: 94, problemSolving: 85, creativity: 86 }
    },
    recentInterviews: [
      {
        _id: 'session_demo_1',
        role: 'Full Stack Engineer',
        type: 'technical',
        score: 88,
        date: new Date(Date.now() - 3600000 * 4).toISOString(),
        status: 'completed'
      },
      {
        _id: 'session_demo_2',
        role: 'Frontend Developer',
        type: 'technical',
        score: 91,
        date: new Date(Date.now() - 86400000).toISOString(),
        status: 'completed'
      },
      {
        _id: 'session_demo_3',
        role: 'Software Engineer',
        type: 'hr',
        score: 85,
        date: new Date(Date.now() - 86400000 * 2).toISOString(),
        status: 'completed'
      }
    ]
  };
};

export const getFallbackBullets = (role = 'Software Engineer') => {
  return [
    `Architected high-throughput ${role} service modules with Express and Node.js, accelerating endpoint response times by 34% through intelligent database indexing.`,
    `Integrated responsive React 18 interfaces and automated state management, supporting 1,000+ daily student sessions with zero downtime.`,
    `Engineered secure JWT authentication and role-based access control, mitigating unauthorized API access and ensuring SOC-2 compliance standards.`,
    `Implemented asynchronous Redis BullMQ queues for background AI evaluation, cutting peak request latency by 45%.`
  ];
};
