// Replace draft text only with accurate personal information.
// Use null for unavailable links; no placeholder links are published.
window.portfolioContent = {
  profile: {
    name: 'Tayyab Ali',
    headline: 'Software Engineer',
    intro: 'Exploring ideas through code, thoughtful systems, and useful software. Welcome to my engineering journey.',
    bio: 'I’m Tayyab Ali, an aspiring software engineer interested in turning ideas into practical, thoughtfully designed software. My direction is to connect clear interfaces with sound engineering, approach problems step by step, and keep improving through learning and feedback. This portfolio is a space to share that journey as it develops.',
    objective: 'To build a strong foundation in software engineering and grow through hands-on projects, collaboration, and internship opportunities, with a focus on useful web applications and reliable systems.',
    interests: 'Web applications & software systems', focus: 'Programming foundations & project development',
    degree: 'BS Software Engineering', institution: 'University of Sindh · FET',
    dates: '2024–2028 · Currently in 3rd year · Expected graduation: 2028'
  },
  email: null, resume: null, github: 'https://github.com/tayyabalihere', linkedin: 'https://www.linkedin.com/in/tayyab-a-737ab824a/',
  skills: [
    { icon: '</>', title: 'Languages & frameworks', text: 'A foundation for structured problem solving and responsive web interfaces, from programming fundamentals to component-based design.', tags: ['HTML5', 'CSS3', 'JavaScript', 'React', 'C++', 'Python'], label: 'PROPOSED FOCUS · SOFTWARE DEVELOPMENT' },
    { icon: '▤', title: 'Data & systems', text: 'A focus on relational data, operating-system fundamentals, and how connected applications store information and communicate.', tags: ['SQL', 'MySQL', 'Linux', 'Database design', 'Distributed systems'], label: 'PROPOSED FOCUS · SYSTEM FUNDAMENTALS' },
    { icon: '⌘', title: 'Parallel computing & tools', text: 'A focus on concurrent execution, dividing workloads, and a practical development toolkit for organizing, testing, and documenting code.', tags: ['Threads & processes', 'OpenMP', 'MPI', 'Git & GitHub', 'VS Code'], label: 'PROPOSED FOCUS · COMPUTING & WORKFLOW' }
  ],
  // These are empty content slots, not completed projects or experience claims.
  projects: [
    {
      id: 'academic', category: 'academic', label: 'Academic project',
      title: 'Second Spark',
      subtitle: 'A platform connecting startup founders with people who want to contribute.',
      tagline: 'Post a startup. Make a contribution.',
      status: 'Startup contribution platform',
      description: 'Second Spark is a platform where founders can list their startups and anyone can contribute. The concept brings startup discovery and community participation together, giving new ideas a place to connect with people interested in helping them grow.',
      image: 'assets/second-spark.png',
      imageAlt: 'Second Spark project presentation: Post a startup. Make a contribution. Green hands assemble a spark-shaped symbol.',
      art: 'systems',
      problem: 'Startup ideas need visibility and a way to connect founders with people interested in contributing. Second Spark addresses the gap between presenting an idea and inviting others to take part.',
      solution: 'A shared platform where founders can list their startups and visitors can discover those startups and make a contribution. The project is presented around a simple invitation: post a startup, make a contribution.',
      stack: [], screenshots: [{ src: 'assets/second-spark.png', caption: 'Second Spark project overview and visual identity, supplied by Tayyab Ali.' }], github: 'https://github.com/tayyabalihere/secondspark', demo: null
    },
    {
      id: 'personal', category: 'personal', label: 'Personal project',
      title: 'Acadlyst',
      subtitle: 'An institute identity bringing technology and leadership together.',
      tagline: 'Institute of Tech & Leadership',
      status: 'Technology & leadership',
      description: 'Acadlyst is presented as an institute focused on technology and leadership. This personal project introduces that direction through a clear name, a blue visual identity, and an open-book A monogram that connects learning with the institute’s identity.',
      image: 'assets/acadlyst.png',
      imageAlt: 'Acadlyst Institute of Tech and Leadership presentation with a blue open-book A monogram.',
      art: 'interface',
      problem: 'An institute spanning technology and leadership needs a clear identity that communicates both its focus and its connection to learning. The project explores how to bring those ideas together in one recognizable presentation.',
      solution: 'A focused institute presentation built around the Acadlyst name, the Institute of Tech & Leadership descriptor, and a blue A-shaped open-book monogram. The supplied cover communicates its educational direction through concise messaging and a consistent visual identity.',
      stack: [],
      screenshots: [{ src: 'assets/acadlyst.png', caption: 'Acadlyst institute overview and open-book A monogram, supplied by Tayyab Ali.' }],
      github: null, demo: null
    },
    {
      id: 'practical', category: 'practical', label: 'Practical project',
      title: 'Symmetric Code',
      subtitle: 'Websites, apps, and business systems designed to make everyday work simpler.',
      tagline: 'Good software moves business.',
      status: 'Business software & digital solutions',
      description: 'Symmetric Code presents a software design and development offering focused on websites, apps, and business systems that make everyday work simpler. Its direction connects thoughtful design with practical software, keeping business needs and day-to-day usability at the center.',
      image: 'assets/symmetric-code.png',
      imageAlt: 'Symmetric Code presentation with the tagline Good software moves business and a violet geometric illustration.',
      art: 'data',
      problem: 'Everyday business work can become harder when digital tools are difficult to use or poorly suited to the task. The project direction focuses on making that work simpler through useful software.',
      solution: 'A software design and development approach spanning websites, applications, and business systems, organized around clear interfaces and practical business needs. The supplied presentation introduces this direction through the Symmetric Code name and visual identity.',
      stack: [],
      screenshots: [{ src: 'assets/symmetric-code.png', caption: 'Symmetric Code overview and violet visual identity, supplied by Tayyab Ali.' }],
      github: null, demo: 'https://symmetriccode.tech/'
    }
  ],
  caseStudy: [
    ['My role', 'Your individual contribution and team responsibilities.'],
    ['Process & implementation', 'Your approach, technology decisions, and reasons for choosing them.'],
    ['Challenges', 'The obstacles you faced and how you worked through them.'],
    ['Outcome', 'The result, evidence of what worked, and lessons learned.']
  ],
  explore: [
    ['Research & publications', 'Research direction: practical applications of parallel and distributed computing, accessible web interfaces, and AI-assisted learning. Potential study topics include how workloads can be divided between processes and how digital tools can make information easier to understand. No research publications are listed at this stage.', 'RESEARCH INTERESTS'],
    ['Open-source work', 'The Second Spark project repository is linked on GitHub. It provides a place to explore the source code behind the startup contribution platform. This portfolio currently highlights my own project code; third-party contributions and merged pull requests are not listed.', 'PROJECT REPOSITORY', 'https://github.com/tayyabalihere/secondspark', 'Explore Second Spark on GitHub'],
    ['Hackathons & competitions', 'Future participation interests include collaborative software challenges, startup prototypes, and practical technology solutions. Second Spark, Symmetric Code, and Acadlyst provide project ideas to develop further in these settings. No competition participation, placements, or awards are claimed here.', 'FUTURE PARTICIPATION INTERESTS'],
    ['Workshops & events', 'Participated in the NotebookLM Training Program conducted by AI Bridge FMS, IIUI, and received a Certificate of Appreciation. Further structured learning includes Flutter training and Modern Web Application Development through Saylani, plus the Google Prompting Essentials specialization.', 'TRAINING & PARTICIPATION', 'assets/certificates/ai-bridge-notebooklm.png', 'View NotebookLM participation certificate'],
    ['Technical articles', 'Engineering note — From an idea to a clear interface: begin with the problem a visitor needs to solve, organize information around that task, and make the next action easy to find. A useful project presentation explains the problem, the proposed solution, and the supporting evidence. Second Spark, Symmetric Code, and Acadlyst follow that structure in the project section.', 'SHORT PORTFOLIO WRITE-UP', '#projects', 'Read the project overviews'],
    ['Volunteer activities', 'Community interests include digital literacy, helping fellow learners understand basic development concepts, and supporting clear project documentation. These are areas for future involvement. No formal volunteer position or completed community initiative has been supplied for this portfolio.', 'COMMUNITY INTERESTS']
  ]
};
