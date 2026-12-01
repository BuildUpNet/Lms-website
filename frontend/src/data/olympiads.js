export const olympiadCategories = [
  {
    id: "math",
    title: "Mathematics Olympiads",
    subtitle: "IOQM, RMO, INMO & IMO",
    badge: "Most Prestigious",
    badgeColor: "bg-red-100 text-[#C8102E] border-red-200",
    color: "from-red-600 via-rose-600 to-[#1a1a2e]",
    targetClasses: "Classes 8 to 12",
    batchMode: "Classroom & Live Online",
    duration: "Academic Year & Intensive Camps",
    description:
      "Specialized training for non-routine mathematics, number theory, combinatorics, geometry, and algebra leading to International Mathematical Olympiad (IMO).",
    overview:
      "Our Mathematics Olympiad program builds deep mathematical maturity beyond standard school and JEE curricula. Students learn how to construct rigorous proofs, spot hidden invariants, and solve multi-stage Olympiad problems under guidance from seasoned Olympiad mentors.",
    exams: [
      "IOQM (Indian Olympiad Qualifier in Mathematics)",
      "RMO (Regional Mathematical Olympiad)",
      "INMO (Indian National Mathematical Olympiad)",
      "IMO (International Mathematical Olympiad)"
    ],
    features: [
      "Non-routine HOTS problem solving",
      "Proof-based mathematics sessions",
      "10+ Years Previous Olympiad Papers"
    ],
    syllabusTopics: [
      {
        area: "Number Theory",
        topics: "Divisibility, modular arithmetic, Fermat & Euler theorems, Diophantine equations, prime factorization"
      },
      {
        area: "Combinatorics",
        topics: "Counting principles, Pigeonhole principle, recurrence relations, graph theory basics, invariants"
      },
      {
        area: "Euclidean Geometry",
        topics: "Triangle centers, cyclic quadrilaterals, radical axis, power of a point, geometric transformations"
      },
      {
        area: "Algebra & Inequalities",
        topics: "Polynomials, functional equations, AM-GM, Cauchy-Schwarz, sequences and series"
      }
    ],
    pathway: [
      { stage: "Stage 1: IOQM", detail: "3-hour integer-answer screening exam conducted nationally across India." },
      { stage: "Stage 2: RMO", detail: "Regional proof-writing contest selecting top scorers for the national stage." },
      { stage: "Stage 3: INMO", detail: "National-level 4-hour proof examination leading to IMOTC selection." },
      { stage: "Stage 4: IMOTC & IMO", detail: "Orientation-cum-Selection Camp and final Indian team training for IMO." }
    ],
    programHighlights: [
      "Weekly proof-writing workshops with step-by-step mentor feedback",
      "Curated problem sheets graded from IOQM to INMO difficulty",
      "Full-length simulated IOQM & RMO mock tests with detailed solutions",
      "Dedicated doubt-clearing sessions with IITian & Olympiad mentors"
    ]
  },
  {
    id: "science",
    title: "Science Olympiads",
    subtitle: "NSO, NSEP, NSEC, NSEB & INPhO",
    badge: "Physics, Chem & Bio",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    color: "from-emerald-600 via-teal-700 to-[#1a1a2e]",
    targetClasses: "Classes 8 to 12",
    batchMode: "Classroom & Live Online",
    duration: "Academic Year & Stage-2 Bootcamps",
    description:
      "Deep dive into advanced scientific concepts, experimental thinking, and high-difficulty application problems in Physics, Chemistry, and Biology.",
    overview:
      "Designed for curious minds aiming for HBCSE National Standard Examinations (NSEP, NSEC, NSEB) and SOF National Science Olympiad (NSO). The curriculum bridges conceptual theory, mathematical modeling, and experimental data analysis.",
    exams: [
      "NSEP / NSEC / NSEB (National Standard Exams)",
      "INPhO / INChO / INBO (National Olympiads)",
      "NSO (National Science Olympiad - SOF)",
      "IBO / IPhO / IChO (International Stages)"
    ],
    features: [
      "Experimental physics & chemistry concepts",
      "Analytical data-driven questions",
      "Mentorship by IITians & subject masters"
    ],
    syllabusTopics: [
      {
        area: "Physics (NSEP / INPhO)",
        topics: "Mechanics, rotational dynamics, electromagnetism, optics, thermodynamics, experimental error analysis"
      },
      {
        area: "Chemistry (NSEC / INChO)",
        topics: "Physical chemistry, chemical kinetics, coordination compounds, organic mechanisms, analytical titrations"
      },
      {
        area: "Biology (NSEB / INBO)",
        topics: "Cell & molecular biology, genetics, plant & animal physiology, ecology, biosystematics"
      },
      {
        area: "Scientific Reasoning (NSO)",
        topics: "Achievers Section HOTS, graph interpretation, real-world experimental design"
      }
    ],
    pathway: [
      { stage: "Stage 1: NSE (NSEP/C/B)", detail: "National Standard Examination testing speed and deep conceptual clarity." },
      { stage: "Stage 2: INO (INPhO/ChO/BO)", detail: "Subjective and analytical national Olympiad stage by HBCSE." },
      { stage: "Stage 3: OCSC Camp", detail: "Theory and laboratory practical training at Homi Bhabha Centre." },
      { stage: "Stage 4: International Stage", detail: "Representing India at IPhO, IChO, and IBO." }
    ],
    programHighlights: [
      "Subject-wise tracks for Physics, Chemistry, Biology, and NSO",
      "Experimental & graph-based problem solving modules",
      "Past 10+ years NSE and INO paper discussions",
      "Strong synergy with IIT-JEE Advanced and NEET top-rank preparation"
    ]
  },
  {
    id: "junior",
    title: "Junior & Foundation Olympiads",
    subtitle: "NSTSE, Homi Bhabha & IJSO",
    badge: "Class 6 to 10",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    color: "from-blue-600 via-indigo-700 to-[#1a1a2e]",
    targetClasses: "Classes 6 to 10",
    batchMode: "Classroom & Live Online",
    duration: "Full Academic Session",
    description:
      "Building razor-sharp logical aptitude, scientific temperament, and foundational speed early so students dominate future competitive exams.",
    overview:
      "An early-start program tailored for middle and high school students (Classes 6 to 10). Alongside excelling in school exams, students master logical reasoning, science application, and quantitative aptitude for NSEJS/IJSO, NSTSE, Homi Bhabha, and SOF/SilverZone Olympiads.",
    exams: [
      "NSTSE (Unified Council)",
      "Homi Bhabha Balvaidnyanik Exam",
      "INJSO (International Junior Science Olympiad)",
      "SilverZone / SOF Olympiads"
    ],
    features: [
      "Mental ability & aptitude workshops",
      "School curriculum enrichment",
      "Early competitive benchmarking"
    ],
    syllabusTopics: [
      {
        area: "Junior Science (NSEJS / INJSO)",
        topics: "Integrated Physics, Chemistry, and Biology concepts up to Class 10+ foundation level"
      },
      {
        area: "Mental Ability & Logic",
        topics: "Number & letter series, puzzles, spatial reasoning, coding-decoding, syllogisms"
      },
      {
        area: "Foundation Mathematics",
        topics: "Number systems, linear & quadratic concepts, triangles, mensuration, data handling"
      },
      {
        area: "Practical & Project Skills",
        topics: "Observation skills, science experiments, and interview readiness for Homi Bhabha Exam"
      }
    ],
    pathway: [
      { stage: "Stage 1: School & Zonal", detail: "SOF, SilverZone, and NSTSE diagnostic benchmarking exams." },
      { stage: "Stage 2: NSEJS / Written", detail: "National Standard Examination in Junior Science & Homi Bhabha written rounds." },
      { stage: "Stage 3: INJSO / Practical", detail: "Indian National Junior Science Olympiad and hands-on practical rounds." },
      { stage: "Stage 4: Future Readiness", detail: "Seamless transition into senior IIT-JEE, NEET, and IOQM tracks." }
    ],
    programHighlights: [
      "100% alignment with NCERT/CBSE/ICSE school syllabus plus Olympiad edge",
      "Weekly mental ability and speed-math drills",
      "Regular diagnostic tests with All-India percentile tracking",
      "Parent-teacher progress updates and personalized mentorship"
    ]
  }
];
