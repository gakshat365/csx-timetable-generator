// Course Data for CSD 2nd Year - Spring 2026
// Based on Lecture_timetable_S26-V1.pdf
// CSD is in Section B for Human Sciences (UG2 CSE/D), Section A for Science II (UG2 CSE/D)

const courses = {
    compulsory: [
        {
            code: "CS6.301",
            name: "Design and Analysis of Software Systems",
            credits: 4,
            ltp: "3-1-0-4",
            instructor: "Raghu Reddy",
            type: "compulsory",
            // Mon(A) & Thu(A): Slot 2 (10:05-11:30)
            slots: [
                { day: 1, start: "10:05", end: "11:30", slotNum: 2 },  // Mon
                { day: 4, start: "10:05", end: "11:30", slotNum: 2 },  // Thu
            ]
        },
        {
            code: "CS7.301",
            name: "Machine, Data and Learning",
            credits: 4,
            ltp: "3-1-0-4",
            instructor: "Sujit Gujar + Praveen P",
            type: "compulsory",
            // Wed(C) & Sat(C): Slot 2 (10:05-11:30)
            slots: [
                { day: 3, start: "10:05", end: "11:30", slotNum: 2 },  // Wed
                { day: 6, start: "10:05", end: "11:30", slotNum: 2 },  // Sat
            ]
        },
        {
            code: "HS8.102b",
            name: "Intro to Human Sciences",
            credits: 4,
            ltp: "3-1-0-4",
            instructor: "Aniket Alam + Ashwin J",
            type: "compulsory",
            section: "Sec B (UG2 CSE/D)",
            // Sec B: Mon(A) & Thu(A): Slot 4 (2:00-3:25)
            slots: [
                { day: 1, start: "14:00", end: "15:25", slotNum: 4 },  // Mon
                { day: 4, start: "14:00", end: "15:25", slotNum: 4 },  // Thu
            ]
        },
        {
            code: "SC1.111a",
            name: "Science II",
            credits: 4,
            ltp: "3-1-0-4",
            instructor: "Chittaranjan Hens and Prabhakar B",
            type: "compulsory",
            section: "Sec A (UG2 CSE/D)",
            // Sec A: Tue(B) & Fri(B): Slot 4 (2:00-3:25)
            slots: [
                { day: 2, start: "14:00", end: "15:25", slotNum: 4 },  // Tue
                { day: 5, start: "14:00", end: "15:25", slotNum: 4 },  // Fri
            ]
        },
        {
            code: "OC3.102",
            name: "Value Education II (H)",
            credits: 2,
            ltp: "0-2-0-2",
            instructor: "TBD",
            type: "compulsory",
            // Wed(C): Slot 3 (11:40-1:05)
            slots: [
                { day: 3, start: "11:40", end: "13:05", slotNum: 3 },  // Wed
            ]
        }
    ],
    theory: [
        {
            code: "CS8.301",
            name: "Introduction to Information Security",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Ankit Gangwal",
            type: "theory",
            half: "H1",
            // Mon(A) & Thu(A): Slot 5 (3:35-5:00)
            slots: [
                { day: 1, start: "15:35", end: "17:00", slotNum: 5 },  // Mon
                { day: 4, start: "15:35", end: "17:00", slotNum: 5 },  // Thu
            ]
        },
        {
            code: "EC5.205",
            name: "Introduction to Coding Theory",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Lalitha V",
            type: "theory",
            half: "H2",
            // Mon(A) & Thu(A): Slot 1 (8:30-9:55)
            slots: [
                { day: 1, start: "08:30", end: "09:55", slotNum: 1 },  // Mon
                { day: 4, start: "08:30", end: "09:55", slotNum: 1 },  // Thu
            ]
        },
        {
            code: "CS1.305",
            name: "Introduction to Algorithms Engineering",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Kishore Kothapalli",
            type: "theory",
            half: "H2",
            // Tue(B) & Fri(B): Slot 1 (8:30-9:55)
            slots: [
                { day: 2, start: "08:30", end: "09:55", slotNum: 1 },  // Tue
                { day: 5, start: "08:30", end: "09:55", slotNum: 1 },  // Fri
            ]
        },
        {
            code: "CS9.312",
            name: "Intro to Quantum Information and Computation",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Uttam Singh",
            type: "theory",
            half: "H1",
            // Tue(B) & Fri(B): Slot 1 (8:30-9:55)
            slots: [
                { day: 2, start: "08:30", end: "09:55", slotNum: 1 },  // Tue
                { day: 5, start: "08:30", end: "09:55", slotNum: 1 },  // Fri
            ]
        },
        {
            code: "CS1.306",
            name: "Numerical Algorithms",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Pawan Kumar",
            type: "theory",
            half: "H1",
            // Listed with Tue(B) & Fri(B) Slot 3 courses (Numerical Algorithms H2 in PDF)
            // But the course info says H1, so likely different slot - need verification
            slots: [
                { day: 2, start: "11:40", end: "13:05", slotNum: 3 },  // Tue
                { day: 5, start: "11:40", end: "13:05", slotNum: 3 },  // Fri
            ]
        },
        {
            code: "EC5.207",
            name: "The Mathematics of Information: Theory & Application",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Prasad Krishnan",
            type: "theory",
            half: "H1",
            // Mon(A) & Thu(A): Slot 1 (8:30-9:55) AND Tue(B) & Fri(B): Slot 6 (5:10-6:40)
            slots: [
                { day: 1, start: "08:30", end: "09:55", slotNum: 1 },  // Mon
                { day: 4, start: "08:30", end: "09:55", slotNum: 1 },  // Thu
                { day: 2, start: "17:10", end: "18:40", slotNum: 6 },  // Tue
                { day: 5, start: "17:10", end: "18:40", slotNum: 6 },  // Fri
            ]
        },
        {
            code: "CS6.303",
            name: "Foundations for Trustworthy Parallel Computing",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Abhishek Kumar Singh",
            type: "theory",
            half: "H2",
            // Mon(A) & Thu(A): Slot 3 (11:40-1:05)
            slots: [
                { day: 1, start: "11:40", end: "13:05", slotNum: 3 },  // Mon
                { day: 4, start: "11:40", end: "13:05", slotNum: 3 },  // Thu
            ]
        }
    ],
    systems: [
        {
            code: "CS7.303",
            name: "Digital Signal Analysis",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Chiranjeevi Yarra",
            type: "systems",
            half: "H2",
            // Mon(A) & Thu(A): Slot 5 (3:35-5:00)
            slots: [
                { day: 1, start: "15:35", end: "17:00", slotNum: 5 },  // Mon
                { day: 4, start: "15:35", end: "17:00", slotNum: 5 },  // Thu
            ]
        },
        {
            code: "CS4.302",
            name: "Data Visualisation",
            credits: 2,
            ltp: "2-0-1-2",
            instructor: "Kamal Karlapalem",
            type: "systems",
            half: "H1",
            maxSeats: 45,
            // Tue(B) & Fri(B): Slot 5 (3:35-5:00)
            slots: [
                { day: 2, start: "15:35", end: "17:00", slotNum: 5 },  // Tue
                { day: 5, start: "15:35", end: "17:00", slotNum: 5 },  // Fri
            ]
        },
        {
            code: "CS9.311",
            name: "Introduction to Brain and Cognition",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Bapi Raju S",
            type: "systems",
            half: "H2",
            // Tue(B) & Fri(B): Slot 2 (10:05-11:30)
            slots: [
                { day: 2, start: "10:05", end: "11:30", slotNum: 2 },  // Tue
                { day: 5, start: "10:05", end: "11:30", slotNum: 2 },  // Fri
            ]
        },
        {
            code: "CS7.302",
            name: "Computer Graphics",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Raghavendra GS + PJ Narayanan",
            type: "systems",
            half: "H2",
            // Wed(C) & Sat(C): Slot 1 (8:30-9:55)
            slots: [
                { day: 3, start: "08:30", end: "09:55", slotNum: 1 },  // Wed
                { day: 6, start: "08:30", end: "09:55", slotNum: 1 },  // Sat
            ]
        },
        {
            code: "CS3.307",
            name: "Performance Modeling of Computer Systems",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Tejas Bodas",
            type: "systems",
            half: "H1",
            // Tue(B) & Fri(B): Slot 2 (10:05-11:30)
            slots: [
                { day: 2, start: "10:05", end: "11:30", slotNum: 2 },  // Tue
                { day: 5, start: "10:05", end: "11:30", slotNum: 2 },  // Fri
            ]
        },
        {
            code: "CS3.302",
            name: "Software Programming for Performance",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Suresh Purini",
            type: "systems",
            half: "H1",
            // Tue(B) & Fri(B): Slot 5 (3:35-5:00)
            slots: [
                { day: 2, start: "15:35", end: "17:00", slotNum: 5 },  // Tue
                { day: 5, start: "15:35", end: "17:00", slotNum: 5 },  // Fri
            ]
        },
        {
            code: "GS0.301",
            name: "Intro to Spatial Sciences & Technology",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "RC Prasad + Kuldeep K",
            type: "systems",
            half: "H2",
            // Mon(A) & Thu(A): Slot 3 (11:40-1:05)
            slots: [
                { day: 1, start: "11:40", end: "13:05", slotNum: 3 },  // Mon
                { day: 4, start: "11:40", end: "13:05", slotNum: 3 },  // Thu
            ]
        },
        {
            code: "CS6.402",
            name: "Engineering Virtual Reality Systems (H)",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "Sai Anirudh Karre + Raghu Reddy",
            type: "systems",
            half: "Full",
            // Tue(B) & Fri(B): Slot 2 (10:05-11:30)
            slots: [
                { day: 2, start: "10:05", end: "11:30", slotNum: 2 },  // Tue
                { day: 5, start: "10:05", end: "11:30", slotNum: 2 },  // Fri
            ]
        },
        {
            code: "EC4.202",
            name: "Intro to Robotics: Perception and Planning",
            credits: 2,
            ltp: "3-1-0-2",
            instructor: "K Madhava Krishna + Antony Thomas",
            type: "systems",
            half: "H1",
            maxSeats: 20,
            // Tue(B) & Fri(B): Slot 4 (2:00-3:25)
            slots: [
                { day: 2, start: "14:00", end: "15:25", slotNum: 4 },  // Tue
                { day: 5, start: "14:00", end: "15:25", slotNum: 4 },  // Fri
            ]
        }
    ]
};

// Course Details from Syllabus
const courseDetails = {
    "CS6.301": {
        prereq: "Intro to Software Systems",
        description: "This course provides an introduction to software engineering concepts through project-based methodology. Students work in small teams to deliver software systems proposed by real industrial clients, learning practical software technologies, process and project management skills needed for team-based software development.",
        topics: [
            "Introduction to Software Engineering, Development Lifecycle, Process Models",
            "Requirements: Analysis, Specification, Estimation, Release Planning",
            "Design: UML Modeling, Architecture, System Decomposition, Architectural Styles",
            "Testing: Unit, Integration, System, Acceptance Testing, Stress Testing",
            "Design Patterns, UI Design, Software Development for Startups"
        ],
        grading: [
            "Project: 40%",
            "Client Feedback (R1, R2): 4%",
            "Coding Assignments: 20%",
            "Quizzes (Q1, Q2): 12%",
            "Class Submissions & Activities: 8%",
            "End Exam/Research Paper: 12%"
        ]
    },
    "CS7.301": {
        prereq: "Data Structures, Computer Programming",
        description: "An introductory course on machine learning fundamentals covering basic ML concepts including overfitting, underfitting, bias-variance tradeoff, local search techniques, genetic algorithms, probability theory, utility theory, decision trees, and Bayesian networks. The course emphasizes both theoretical understanding and practical hands-on experience.",
        topics: [
            "Overview of AI and ML: Basic concepts, Data and generalization, Overfitting/Underfitting, Bias-Variance tradeoff",
            "Local Search Techniques and Genetic Algorithms",
            "Probability and Utility Theory",
            "Decision Theory and Markov Decision Processes (MDP)",
            "Decision Tree Learning: Information Gain concept",
            "Bayesian Networks: Fundamentals and Probabilistic inference"
        ],
        grading: [
            "Assignments: 35%",
            "Quizzes: 15%",
            "Mid Exam: 20%",
            "End Exam: 30%"
        ]
    },
    "HS8.102": {
        prereq: "None",
        description: "A foundational course introducing human sciences disciplines from sociological and anthropological perspectives. The course covers human rights, ethics, digital society, and contemporary issues through an interdisciplinary approach, preparing students to understand social context and human-digital interactions.",
        topics: [
            "Understanding Human Sciences fundamentals",
            "Sociology and Anthropology perspectives",
            "Ethics and Human Rights",
            "Digital Society and Technology Ethics",
            "Human-Digital Interactions",
            "Contemporary Social Issues"
        ],
        grading: [
            "Balanced between assignments, quizzes, exams, and class participation"
        ]
    },
    "SC1.111": {
        prereq: "None",
        description: "A comprehensive science course covering core scientific principles and concepts. This course integrates concepts from physics, chemistry, and biological sciences with emphasis on understanding natural phenomena and their applications.",
        topics: [
            "Physics fundamentals",
            "Chemistry concepts",
            "Biological sciences principles",
            "Laboratory techniques and experiments",
            "Scientific problem-solving methods",
            "Integration of multi-disciplinary scientific concepts"
        ],
        grading: [
            "Exams: 40-50%",
            "Assignments/Labs: 20-30%",
            "Quizzes: 20-30%"
        ]
    },
    "OC3.102": {
        prereq: "None",
        description: "Value Education course focusing on ethical values, personal development, and holistic growth of students.",
        topics: [
            "Ethics and moral values",
            "Personal development",
            "Social responsibility",
            "Holistic well-being"
        ],
        grading: []
    },
    "CS8.301": {
        prereq: "Discrete Structures, Programming Languages",
        description: "Introductory course covering fundamental cryptography, system security, intrusion detection, software vulnerabilities, IoT security architecture, and blockchain technology. The course bridges theoretical concepts with practical security implementation.",
        topics: [
            "Basics of Cryptography: Goals, Types of attacks, Number Theory, Symmetric and public key cryptography",
            "System Security: Intrusion detection, Software vulnerabilities (buffer overflow, SQL injection, phishing)",
            "Network Security: Encrypting communication channels, Security protocols",
            "IoT Security: Architecture, Security requirements, Threat models, Taxonomy of protocols",
            "Blockchain: Applications, Centralized vs decentralized, Consensus algorithms, Block formation"
        ],
        grading: [
            "In-Class Tests: 20%",
            "Assignments: 20%",
            "Mid Semester Exam: 20%",
            "End Semester Exam: 40%"
        ]
    },
    "EC5.205": {
        prereq: "None",
        description: "Introductory course on error correction coding and Shannon's information theory. Students learn about channel capacity, encoding/decoding techniques, linear codes, Hamming codes, and Reed-Solomon codes.",
        topics: [
            "Channel Capacity: Noisy channels, Shannon's Theorem, Block codes, Maximum-likelihood decoding",
            "Linear Codes: Bounds, Minimum distance, Generator and parity-check matrices, Syndrome decoding",
            "Specific Codes: Repetition codes, Hamming codes, Finite field basics, RS Codes",
            "Advanced Codes: Reed-Muller Codes, BCH Codes, Convolutional Codes"
        ],
        grading: [
            "Quiz: 20%",
            "Scribing: 10%",
            "Assignments/Problem Sets: 15%",
            "End Semester Exam: 40%",
            "Viva: 15%"
        ]
    },
    "CS1.305": {
        prereq: "None",
        description: "Practical algorithm engineering course addressing the gap between classical algorithm theory and real-world implementation. Focus on understanding algorithm performance in relation to input characteristics and engineering efficient algorithms.",
        topics: [
            "Algorithm Engineering fundamentals and scope",
            "Performance analysis and input characteristics",
            "Algorithm implementation strategies",
            "Graph algorithms",
            "Semi-numerical algorithms",
            "Real-world performance tuning techniques"
        ],
        grading: []
    },
    "CS9.312": {
        prereq: "None (suitable for beginners)",
        description: "Introductory course on quantum computing and quantum information theory for students with no prior quantum mechanics background. Covers quantum postulates, quantum circuits, basic quantum algorithms, and computational complexity in the quantum domain.",
        topics: [
            "Foundations: Quantum mechanics, Qubits, Pure and mixed states, Measurements, Entanglement",
            "Quantum Circuits: Gates, Circuit construction, Universal gates",
            "Quantum Algorithms: Basic and advanced quantum algorithms",
            "Quantum Computing Models: Running times and complexity analysis",
            "Quantum Information Processing: Entropy, Information tasks"
        ],
        grading: [
            "Quiz-1: 20%",
            "Quiz-2: 20%",
            "Mid Exam: 20%",
            "End Exam: 40%"
        ]
    },
    "CS1.306": {
        prereq: "None",
        description: "Course on numerical methods and algorithms for solving mathematical problems computationally. Covers floating-point arithmetic, solution of linear and nonlinear equations, polynomial approximation, and numerical integration/differentiation methods.",
        topics: [
            "Numerical methods fundamentals",
            "Floating-point representation and error analysis",
            "Linear algebraic systems and solution methods",
            "Nonlinear equations and root-finding algorithms",
            "Polynomial approximation and interpolation",
            "Numerical integration and differentiation techniques",
            "Stability and convergence analysis"
        ],
        grading: []
    },
    "EC5.207": {
        prereq: "None",
        description: "Advanced course on mathematical foundations of information theory with applications. Covers probability review, information-theoretic quantities, typicality, source coding, and applications to communication, data processing, storage, security, and privacy.",
        topics: [
            "Foundations: Probability Review, Information Theoretic Quantities, Entropy and mutual information",
            "Source Coding: Typicality, Source Coding Theorem",
            "Applications: Communication, Data processing, Storage, Cryptography, Privacy"
        ],
        grading: [
            "Assignments: 30%",
            "Mid Semester Exam: 30%",
            "End Semester Exam: 40%"
        ]
    },
    "CS6.303": {
        prereq: "None",
        description: "Foundational course on building trustworthy and secure parallel computing systems. Covers principles of parallel algorithm design, correctness analysis, synchronization mechanisms, and security aspects of parallel systems.",
        topics: [
            "Parallel computing principles and models",
            "Parallel algorithm design and analysis",
            "Synchronization and mutual exclusion",
            "Memory consistency models",
            "Correctness verification for parallel systems",
            "Security in parallel systems",
            "Trust mechanisms in distributed systems"
        ],
        grading: []
    },
    "CS7.303": {
        prereq: "None (Core course for CLD program)",
        description: "Mathematical course on digital signal processing fundamentals. Covers signal representation, Fourier analysis, sampling, quantization, Z-transforms, FIR/IIR filters, and digital filter design with applications to speech signal processing.",
        topics: [
            "Fundamentals: Fourier series and transform, Sampling, Quantization, Signal types",
            "Transform Analysis: Z-transform, FIR systems, IIR systems, Digital filter design",
            "Applications: Speech signal processing, Speech event extraction, Feature analysis"
        ],
        grading: [
            "Assignments: 20%",
            "Quiz: 30%",
            "End Exam: 50%"
        ]
    },
    "CS4.302": {
        prereq: "Statistics",
        description: "Course on visual representation and communication of data. Covers principles of data visualization, design techniques, and tools for creating effective visual representations of complex datasets.",
        topics: [
            "The Purpose of Visualization",
            "Visualization Design principles",
            "Exploratory Data Analysis (EDA)",
            "Perception in visualization",
            "Interaction techniques",
            "Using Space Efficiently in 2D",
            "Color theory and application",
            "Complex dataset visualization project"
        ],
        grading: [
            "Assignments: 40%",
            "Project: 60%"
        ]
    },
    "CS9.311": {
        prereq: "None",
        description: "Foundational course introducing brain anatomy, cognition research, and investigation methods. Covers vision, memory, knowledge, and thinking through seminal research findings.",
        topics: [
            "Brain and Methods: Anatomy, Spatial/temporal aspects, Investigation methods",
            "Vision and Perception: Visual perception, Object recognition, Attention",
            "Memory Systems: Acquisition, Retrieval, Complex event memory, Consolidation",
            "Knowledge and Language: Concepts, Categorization, Language, Semantic memory",
            "Thinking and Cognition: Problem-solving, Reasoning, Intelligence, Consciousness"
        ],
        grading: []
    },
    "CS7.302": {
        prereq: "None",
        description: "Fundamental course on computer graphics principles and techniques. Covers rendering, geometric transformations, lighting models, shading, and 3D graphics algorithms.",
        topics: [
            "Graphics pipeline and rendering pipeline",
            "Geometric transformations and coordinate systems",
            "Lighting and shading models (Phong, Gouraud, etc.)",
            "Texture mapping",
            "3D graphics algorithms (Hidden surface removal, etc.)",
            "Graphics hardware and optimization",
            "Real-time rendering considerations"
        ],
        grading: []
    },
    "CS3.307": {
        prereq: "None",
        description: "Analytical course on performance evaluation and modeling of computer systems. Teaches queuing theory, workload characterization, bottleneck identification, and performance prediction techniques.",
        topics: [
            "Performance metrics and measurement techniques",
            "Queuing theory fundamentals",
            "Workload characterization methods",
            "Bottleneck analysis and identification",
            "Performance modeling techniques",
            "System optimization strategies",
            "Capacity planning"
        ],
        grading: []
    },
    "CS3.302": {
        prereq: "Basics of Algorithm Analysis, Computer Architecture",
        description: "Practical course on writing high-performance software. Covers optimization techniques, profiling, compiler optimizations, memory hierarchy utilization, and parallel programming for performance.",
        topics: [
            "Algorithmic Optimizations: Language-dependent performance, Loop ordering, Vectorization",
            "Memory Hierarchy: Cache review, Conflict miss analysis, Cache-aware optimizations, Tiling",
            "SIMD/Vector Processing: Flynn's Taxonomy, Data Parallelism, Vector Processing",
            "Multi-core Programming: Shared Memory, Pthreads, TBB, OpenMP, Synchronization",
            "Hardware Accelerators: GPU Architecture basics"
        ],
        grading: [
            "Quizzes: 40%",
            "Assignments & Project: 30%",
            "End Semester: 30%"
        ]
    },
    "GS0.301": {
        prereq: "None",
        description: "Introductory course on spatial sciences, geospatial technologies, and their applications. Covers fundamentals of geographical information systems, remote sensing, spatial analysis, and geographic data processing.",
        topics: [
            "Spatial Science Fundamentals: What is special about Spatial Data, Geo-AI concepts",
            "Satellite Imagery and Remote Sensing: Processing and case studies",
            "Spatial Data Handling: Data models, GIS, Global Navigational Satellite Systems",
            "Spatial Analysis: Vector and raster data analysis, Spatial-temporal integration",
            "Visualization and Web GIS: Geovisualization, Interactive mapping",
            "Applications: Environmental planning, Location-based services, Spatial statistics"
        ],
        grading: []
    },
    "CS6.402": {
        prereq: "Programming knowledge (Python, C, C++)",
        description: "Project-based course on designing and implementing VR systems. Covers VR fundamentals, physics of virtual environments, requirement engineering, design practices, game engines, testing strategies, and deployment.",
        topics: [
            "VR Fundamentals: Experiences, Use-cases, Hardware-software integration, Human physiology",
            "Physics of Virtual Environments: Geometry, Position/orientation, View transformations, Tracking",
            "Requirement Engineering for VR: Elicitation, Specification, VR-specific requirements",
            "VR Design: Tools, Automated generation, Design guidelines",
            "Game Engines and VR SDKs: Development strategies, Gameplay, Asset management",
            "Quality Testing and Deployment: Testing strategies, Scaling, Analytics"
        ],
        grading: [
            "Class Activities: 15%",
            "Quiz: 20%",
            "Lab: 25%",
            "Main Project: 40%"
        ]
    },
    "EC4.202": {
        prereq: "None",
        description: "Foundational robotics course covering perception, localization, motion planning, and feedback control for autonomous systems. Combines theoretical frameworks with practical simulation environments including ROS and MuJoCo.",
        topics: [
            "Perception and Localization: Sensor types, Error characterization, Visual perception",
            "Motion Planning and Control: Configuration space, Sampling-based planning, Kinematics, PID control",
            "Simulation and Tools: ROS basics, MuJoCo physics simulator, Visualization",
            "Mathematical Frameworks: Optimization methods, Control theory, Linear algebra"
        ],
        grading: [
            "Quiz 1: 10%",
            "Mid Semester Exam: 30%",
            "Assignments: 20%",
            "Project: 40%"
        ]
    }
};

// Time slots for the timetable (matching the PDF structure)
const timeSlots = [
    { label: "8:30-9:55 AM", start: "08:30", end: "09:55", slotNum: 1 },
    { label: "10:05-11:30 AM", start: "10:05", end: "11:30", slotNum: 2 },
    { label: "11:40-1:05 PM", start: "11:40", end: "13:05", slotNum: 3 },
    { label: "1:05-2:00 PM", start: "13:05", end: "14:00", isLunch: true },
    { label: "2:00-3:25 PM", start: "14:00", end: "15:25", slotNum: 4 },
    { label: "3:35-5:00 PM", start: "15:35", end: "17:00", slotNum: 5 },
    { label: "5:10-6:40 PM", start: "17:10", end: "18:40", slotNum: 6 }
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dayLabels = ["Mon (A)", "Tue (B)", "Wed (C)", "Thu (A)", "Fri (B)", "Sat (C)"];

// State
let selectedCourses = [];
let timetableData = {};
let currentFilter = 'all'; // 'all', 'H1', or 'H2'
let isDarkMode = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeTimetable();
    renderCourses();
    loadFromLocalStorage();
    setupEventListeners();
    setupCourseModalListeners();
});

function initializeTheme() {
    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        isDarkMode = true;
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon();
    }
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    }
    
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = isDarkMode ? '☀️' : '🌙';
}

function initializeTimetable() {
    const tbody = document.getElementById('timetable-body');
    const thead = document.querySelector('.timetable thead tr');
    tbody.innerHTML = '';
    
    // Update header with day labels
    thead.innerHTML = '<th class="time-header">Slot / Time</th>';
    dayLabels.forEach(label => {
        thead.innerHTML += `<th>${label}</th>`;
    });

    timeSlots.forEach((slot, index) => {
        const row = document.createElement('tr');
        
        // Time cell
        const timeCell = document.createElement('td');
        timeCell.className = 'time-cell';
        if (slot.isLunch) {
            timeCell.innerHTML = `<strong>LUNCH</strong><br>${slot.label}`;
        } else {
            timeCell.innerHTML = `<strong>Slot ${slot.slotNum}</strong><br>${slot.label}`;
        }
        row.appendChild(timeCell);

        // Day cells (6 days including Saturday)
        for (let day = 0; day < 6; day++) {
            const cell = document.createElement('td');
            const slotKey = `${day}-${index}`;
            cell.id = `slot-${slotKey}`;
            
            if (slot.isLunch) {
                cell.className = 'lunch-break';
                cell.textContent = 'Lunch';
            } else {
                cell.innerHTML = '<div class="timetable-slot"></div>';
            }
            
            row.appendChild(cell);
        }

        tbody.appendChild(row);
    });
}

function renderCourses() {
    renderCourseList('compulsory-courses', courses.compulsory);
    renderCourseList('theory-courses', courses.theory);
    renderCourseList('systems-courses', courses.systems);
}

// Click timer for distinguishing single vs double clicks
let clickTimer = null;
const DOUBLE_CLICK_DELAY = 250; // ms

function renderCourseList(containerId, courseList) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    courseList.forEach(course => {
        const courseElement = document.createElement('div');
        courseElement.className = `course-item ${course.type}`;
        courseElement.dataset.code = course.code;
        
        const isSelected = selectedCourses.some(c => c.code === course.code);
        if (isSelected) {
            courseElement.classList.add('selected');
        }

        courseElement.innerHTML = `
            <div class="course-code">${course.code}</div>
            <div class="course-name">${course.name}</div>
            <div class="course-info">${course.instructor}</div>
            ${course.section ? `<div class="course-info" style="color: #059669; font-weight: 600;">${course.section}</div>` : ''}
            ${course.note ? `<div class="course-info" style="color: #d97706; font-size: 0.7rem;">${course.note}</div>` : ''}
            <span class="course-credits">${course.credits} Credits</span>
            ${course.half ? `<span class="course-half">${course.half}</span>` : ''}
            ${course.maxSeats ? `<span class="course-half">Max: ${course.maxSeats}</span>` : ''}
        `;

        courseElement.addEventListener('click', (e) => {
            if (clickTimer) {
                clearTimeout(clickTimer);
                clickTimer = null;
                return; // Double click detected, don't toggle
            }
            clickTimer = setTimeout(() => {
                clickTimer = null;
                toggleCourse(course);
            }, DOUBLE_CLICK_DELAY);
        });
        courseElement.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            if (clickTimer) {
                clearTimeout(clickTimer);
                clickTimer = null;
            }
            showCourseDetails(course);
        });
        container.appendChild(courseElement);
    });
}

function toggleCourse(course) {
    const isSelected = selectedCourses.some(c => c.code === course.code);

    if (isSelected) {
        removeCourse(course);
    } else {
        const conflict = checkConflicts(course);
        if (conflict) {
            showConflictModal(conflict);
            return;
        }
        addCourse(course);
    }

    updateUI();
    saveToLocalStorage();
}

function checkConflicts(newCourse) {
    for (const slot of newCourse.slots) {
        const slotIndex = getSlotIndex(slot.start);
        if (slotIndex === -1) continue;
        
        const dayIndex = slot.day - 1;
        const slotKey = `${dayIndex}-${slotIndex}`;

        const existingData = timetableData[slotKey];
        if (existingData) {
            // Handle array of courses (multiple in same slot)
            const existingCourses = Array.isArray(existingData) ? existingData : [existingData];
            
            for (const existingCourse of existingCourses) {
                // Check if they're in different halves (H1 vs H2) - no conflict
                if (newCourse.half && existingCourse.half && 
                    newCourse.half !== existingCourse.half &&
                    newCourse.half !== 'Full' && existingCourse.half !== 'Full') {
                    continue; // No conflict - different halves
                }
                return {
                    newCourse: newCourse,
                    existingCourse: existingCourse,
                    day: days[dayIndex],
                    time: `${slot.start}-${slot.end}`
                };
            }
        }
    }
    return null;
}

function addCourse(course) {
    selectedCourses.push(course);
    
    course.slots.forEach(slot => {
        const slotIndex = getSlotIndex(slot.start);
        if (slotIndex === -1) return;
        
        const dayIndex = slot.day - 1;
        const slotKey = `${dayIndex}-${slotIndex}`;
        
        if (!timetableData[slotKey]) {
            timetableData[slotKey] = course;
        } else {
            // Multiple courses in same slot (different halves)
            const existing = timetableData[slotKey];
            if (Array.isArray(existing)) {
                existing.push(course);
            } else {
                timetableData[slotKey] = [existing, course];
            }
        }
    });
}

function removeCourse(course) {
    selectedCourses = selectedCourses.filter(c => c.code !== course.code);
    
    course.slots.forEach(slot => {
        const slotIndex = getSlotIndex(slot.start);
        if (slotIndex === -1) return;
        
        const dayIndex = slot.day - 1;
        const slotKey = `${dayIndex}-${slotIndex}`;
        
        if (Array.isArray(timetableData[slotKey])) {
            timetableData[slotKey] = timetableData[slotKey].filter(c => c.code !== course.code);
            if (timetableData[slotKey].length === 1) {
                timetableData[slotKey] = timetableData[slotKey][0];
            } else if (timetableData[slotKey].length === 0) {
                delete timetableData[slotKey];
            }
        } else if (timetableData[slotKey]?.code === course.code) {
            delete timetableData[slotKey];
        }
    });
}

function getSlotIndex(time) {
    const timeMap = {
        "08:30": 0,
        "10:05": 1,
        "11:40": 2,
        "13:05": 3,
        "14:00": 4,
        "15:35": 5,
        "17:10": 6
    };
    return timeMap[time] !== undefined ? timeMap[time] : -1;
}

function updateUI() {
    document.querySelectorAll('.course-item').forEach(item => {
        const code = item.dataset.code;
        const isSelected = selectedCourses.some(c => c.code === code);
        item.classList.toggle('selected', isSelected);
    });

    updateTimetableDisplay();
    updateSummary();
}

function updateTimetableDisplay() {
    // Clear all slots first
    for (let day = 0; day < 6; day++) {
        for (let slot = 0; slot < timeSlots.length; slot++) {
            if (timeSlots[slot].isLunch) continue;
            const cell = document.getElementById(`slot-${day}-${slot}`);
            if (cell) {
                cell.innerHTML = '<div class="timetable-slot"></div>';
            }
        }
    }

    // Filter courses based on current filter
    const filteredCourses = selectedCourses.filter(course => {
        if (currentFilter === 'all') return true;
        if (!course.half) return true; // Compulsory courses without half always show
        if (course.half === 'Full') return true; // Full semester courses always show
        return course.half === currentFilter;
    });

    // Fill in filtered courses
    filteredCourses.forEach(course => {
        course.slots.forEach(slot => {
            const slotIndex = getSlotIndex(slot.start);
            if (slotIndex === -1) return;
            
            const dayIndex = slot.day - 1;
            const cell = document.getElementById(`slot-${dayIndex}-${slotIndex}`);
            
            if (cell) {
                const slotDiv = cell.querySelector('.timetable-slot');
                if (slotDiv) {
                    const courseDiv = document.createElement('div');
                    courseDiv.className = `slot-course ${course.type}`;
                    courseDiv.dataset.code = course.code;
                    courseDiv.innerHTML = `
                        <div class="slot-code">${course.code}</div>
                        <div class="slot-name">${course.name.substring(0, 18)}${course.name.length > 18 ? '...' : ''}</div>
                        ${course.half ? `<div class="slot-room">${course.half}</div>` : ''}
                    `;
                    
                    courseDiv.addEventListener('click', (e) => {
                        if (clickTimer) {
                            clearTimeout(clickTimer);
                            clickTimer = null;
                            return;
                        }
                        clickTimer = setTimeout(() => {
                            clickTimer = null;
                            removeCourse(course);
                            updateUI();
                            saveToLocalStorage();
                        }, DOUBLE_CLICK_DELAY);
                    });
                    
                    courseDiv.addEventListener('dblclick', (e) => {
                        e.stopPropagation();
                        if (clickTimer) {
                            clearTimeout(clickTimer);
                            clickTimer = null;
                        }
                        showCourseDetails(course);
                    });
                    
                    slotDiv.appendChild(courseDiv);
                }
            }
        });
    });
}

function updateSummary() {
    const totalCredits = selectedCourses.reduce((sum, c) => sum + c.credits, 0);
    const coursesCount = selectedCourses.length;
    const theoryCount = selectedCourses.filter(c => c.type === 'theory').length;
    const systemsCount = selectedCourses.filter(c => c.type === 'systems').length;

    document.getElementById('total-credits').textContent = totalCredits;
    document.getElementById('courses-count').textContent = coursesCount;
    document.getElementById('theory-count').textContent = theoryCount;
    document.getElementById('systems-count').textContent = systemsCount;

    const selectedList = document.getElementById('selected-list');
    selectedList.innerHTML = '';
    
    selectedCourses.forEach(course => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${course.code} - ${course.name} ${course.half ? `(${course.half})` : ''}
            <span class="remove-course" data-code="${course.code}">✕</span>
        `;
        li.querySelector('.remove-course').addEventListener('click', (e) => {
            e.stopPropagation();
            const code = e.target.dataset.code;
            const courseToRemove = selectedCourses.find(c => c.code === code);
            if (courseToRemove) {
                removeCourse(courseToRemove);
                updateUI();
                saveToLocalStorage();
            }
        });
        selectedList.appendChild(li);
    });
}

function showConflictModal(conflict) {
    const modal = document.getElementById('conflict-modal');
    const message = document.getElementById('conflict-message');
    
    let conflictMsg = `"${conflict.newCourse.name}"`;
    if (conflict.newCourse.half) conflictMsg += ` (${conflict.newCourse.half})`;
    conflictMsg += ` conflicts with "${conflict.existingCourse.name}"`;
    if (conflict.existingCourse.half) conflictMsg += ` (${conflict.existingCourse.half})`;
    conflictMsg += ` on ${conflict.day} at ${conflict.time}`;
    
    message.textContent = conflictMsg;
    modal.style.display = 'block';
}

function setupEventListeners() {
    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    document.getElementById('clear-btn').addEventListener('click', () => {
        selectedCourses = [];
        timetableData = {};
        updateUI();
        saveToLocalStorage();
    });

    document.getElementById('export-btn').addEventListener('click', exportTimetable);
    
    document.getElementById('download-img-btn').addEventListener('click', downloadAsImage);

    // Select all compulsory courses on click
    document.getElementById('select-all-compulsory').addEventListener('click', selectAllCompulsory);

    // Toggle filter buttons (H1/H2/All)
    const toggleOptions = document.querySelectorAll('.toggle-option');
    const slider = document.getElementById('toggle-slider');
    
    toggleOptions.forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            toggleOptions.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Move slider
            slider.className = 'toggle-slider';
            slider.classList.add(`pos-${index + 1}`);
            
            currentFilter = e.target.dataset.filter;
            updateTimetableDisplay();
        });
    });

    document.querySelector('.close-modal').addEventListener('click', () => {
        document.getElementById('conflict-modal').style.display = 'none';
    });

    document.getElementById('conflict-ok').addEventListener('click', () => {
        document.getElementById('conflict-modal').style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        const modal = document.getElementById('conflict-modal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function selectAllCompulsory() {
    // Check if all compulsory courses are already selected
    const allSelected = courses.compulsory.every(course => 
        selectedCourses.some(c => c.code === course.code)
    );

    if (allSelected) {
        // Deselect all compulsory courses
        courses.compulsory.forEach(course => {
            if (selectedCourses.some(c => c.code === course.code)) {
                removeCourse(course);
            }
        });
    } else {
        // Select all compulsory courses that aren't already selected
        courses.compulsory.forEach(course => {
            if (!selectedCourses.some(c => c.code === course.code)) {
                const conflict = checkConflicts(course);
                if (!conflict) {
                    addCourse(course);
                }
            }
        });
    }

    updateUI();
    saveToLocalStorage();
}

function saveToLocalStorage() {
    const data = {
        selectedCourses: selectedCourses.map(c => c.code)
    };
    localStorage.setItem('csd-timetable', JSON.stringify(data));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('csd-timetable');
    if (saved) {
        const data = JSON.parse(saved);
        const allCourses = [...courses.compulsory, ...courses.theory, ...courses.systems];
        
        data.selectedCourses.forEach(code => {
            const course = allCourses.find(c => c.code === code);
            if (course && !selectedCourses.some(c => c.code === code)) {
                // Skip conflict check on load - just add
                selectedCourses.push(course);
                course.slots.forEach(slot => {
                    const slotIndex = getSlotIndex(slot.start);
                    if (slotIndex === -1) return;
                    const dayIndex = slot.day - 1;
                    const slotKey = `${dayIndex}-${slotIndex}`;
                    if (!timetableData[slotKey]) {
                        timetableData[slotKey] = course;
                    } else {
                        const existing = timetableData[slotKey];
                        if (Array.isArray(existing)) {
                            existing.push(course);
                        } else {
                            timetableData[slotKey] = [existing, course];
                        }
                    }
                });
            }
        });
        
        updateUI();
    }
}

function exportTimetable() {
    let exportText = "CSD 2nd Year Timetable - Spring 2026\n";
    exportText += "=".repeat(50) + "\n\n";
    
    exportText += "Selected Courses:\n";
    exportText += "-".repeat(30) + "\n";
    selectedCourses.forEach(course => {
        exportText += `• ${course.code} - ${course.name}`;
        if (course.half) exportText += ` [${course.half}]`;
        exportText += ` (${course.credits} credits)\n`;
        exportText += `  Instructor: ${course.instructor}\n`;
        if (course.slots.length > 0) {
            const slotTimes = course.slots.map(s => `${days[s.day-1]} ${s.start}-${s.end}`).join(', ');
            exportText += `  Times: ${slotTimes}\n`;
        }
        exportText += '\n';
    });

    exportText += "\nTotal Credits: " + selectedCourses.reduce((sum, c) => sum + c.credits, 0) + "\n";
    exportText += "Theory Electives: " + selectedCourses.filter(c => c.type === 'theory').length + "\n";
    exportText += "Systems Electives: " + selectedCourses.filter(c => c.type === 'systems').length + "\n";

    const blob = new Blob([exportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'csd-timetable-s26.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function downloadAsImage() {
    const timetableWrapper = document.querySelector('.timetable-wrapper');
    const filterLabel = currentFilter === 'all' ? 'Full' : currentFilter;
    
    // Add a temporary class for better image rendering
    timetableWrapper.classList.add('capturing');
    
    html2canvas(timetableWrapper, {
        backgroundColor: '#ffffff',
        scale: 2, // Higher resolution
        logging: false,
        useCORS: true,
        allowTaint: true
    }).then(canvas => {
        timetableWrapper.classList.remove('capturing');
        
        // Create download link
        const link = document.createElement('a');
        link.download = `timetable-${filterLabel}-${new Date().toISOString().slice(0,10)}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }).catch(err => {
        timetableWrapper.classList.remove('capturing');
        console.error('Error capturing timetable:', err);
        alert('Error downloading image. Please try again.');
    });
}

// Current course being viewed in the modal
let currentModalCourse = null;

function showCourseDetails(course) {
    currentModalCourse = course;
    const modal = document.getElementById('course-details-modal');
    
    // Get course code without section suffix (e.g., "HS8.102b" -> "HS8.102")
    const baseCode = course.code.replace(/[a-z]$/i, '');
    const details = courseDetails[baseCode] || courseDetails[course.code] || {
        prereq: "Not specified",
        description: "Course description not available.",
        topics: [],
        grading: []
    };
    
    // Populate modal content
    document.getElementById('modal-course-code').textContent = course.code;
    document.getElementById('modal-course-name').textContent = course.name;
    document.getElementById('modal-credits').textContent = `${course.credits} Credits`;
    document.getElementById('modal-ltp').textContent = course.ltp || 'N/A';
    
    const halfBadge = document.getElementById('modal-half');
    if (course.half) {
        halfBadge.textContent = course.half;
        halfBadge.style.display = 'inline-block';
    } else {
        halfBadge.style.display = 'none';
    }
    
    document.getElementById('modal-instructor').textContent = course.instructor;
    
    // Prerequisites
    const prereqSection = document.getElementById('modal-prereq-section');
    const prereqText = document.getElementById('modal-prereq');
    if (details.prereq && details.prereq !== "None") {
        prereqText.textContent = details.prereq;
        prereqSection.classList.remove('hidden');
    } else {
        prereqSection.classList.add('hidden');
    }
    
    // Description
    document.getElementById('modal-description').textContent = details.description;
    
    // Topics
    const topicsSection = document.getElementById('modal-topics-section');
    const topicsList = document.getElementById('modal-topics');
    topicsList.innerHTML = '';
    if (details.topics && details.topics.length > 0) {
        details.topics.forEach(topic => {
            const li = document.createElement('li');
            li.textContent = topic;
            topicsList.appendChild(li);
        });
        topicsSection.classList.remove('hidden');
    } else {
        topicsSection.classList.add('hidden');
    }
    
    // Grading
    const gradingSection = document.getElementById('modal-grading-section');
    const gradingList = document.getElementById('modal-grading');
    gradingList.innerHTML = '';
    if (details.grading && details.grading.length > 0) {
        details.grading.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            gradingList.appendChild(li);
        });
        gradingSection.classList.remove('hidden');
    } else {
        gradingSection.classList.add('hidden');
    }
    
    // Update select button state
    const selectBtn = document.getElementById('course-modal-select');
    const isSelected = selectedCourses.some(c => c.code === course.code);
    selectBtn.textContent = isSelected ? 'Deselect Course' : 'Select Course';
    selectBtn.className = isSelected ? 'btn btn-secondary' : 'btn btn-primary';
    
    // Show modal
    modal.style.display = 'block';
}

function hideCourseDetailsModal() {
    document.getElementById('course-details-modal').style.display = 'none';
    currentModalCourse = null;
}

function setupCourseModalListeners() {
    const modal = document.getElementById('course-details-modal');
    
    // Close button
    document.querySelector('.close-course-modal').addEventListener('click', hideCourseDetailsModal);
    
    // Close button in footer
    document.getElementById('course-modal-close').addEventListener('click', hideCourseDetailsModal);
    
    // Select/Deselect button
    document.getElementById('course-modal-select').addEventListener('click', () => {
        if (currentModalCourse) {
            toggleCourse(currentModalCourse);
            // Update button state
            const isSelected = selectedCourses.some(c => c.code === currentModalCourse.code);
            const selectBtn = document.getElementById('course-modal-select');
            selectBtn.textContent = isSelected ? 'Deselect Course' : 'Select Course';
            selectBtn.className = isSelected ? 'btn btn-secondary' : 'btn btn-primary';
        }
    });
    
    // Click outside to close
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideCourseDetailsModal();
        }
    });
    
    // Escape key to close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            hideCourseDetailsModal();
        }
    });
}
