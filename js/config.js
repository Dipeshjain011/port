// Edit only this file to change your details
const CONFIG = {
  firstName: "DIPESH",
  fullName: "DIPESH JAIN",
  role: "Full Stack",
  title: "Web Developer",
  location: "Nathdwara, Rajasthan, India",
  about: "I'm Dipesh, a Computer Science undergraduate (Aug 2024 – Present) with hands-on experience building web and mobile applications using React.js, PHP, MySQL, Node.js and Express.js. National hackathon semi-finalist and IDE Bootcamp attendee with strong foundations in software engineering and UI/UX design.",
  email: "jaindeep011@gmail.com",
  linkedin: "https://linkedin.com/in/dipesh-jain-50746b325",
  github: "https://github.com/Dipeshjain011",
  photo: "assets/photo.png",
  resume: "assets/Dipesh_Jain_Resume.pdf",
  skills: {
    "Languages": "JavaScript, C, C++",
    "Frontend": "React.js, HTML5, CSS3, Tailwind CSS, Responsive Web Design, UI/UX Design",
    "Backend and Database": "Node.js, Express.js, REST API Development, MySQL, Database Design",
    "Tools and Practices": "Git, GitHub, VS Code, Agile Methodology, DevOps, System Analysis"
  },
  projects: [
    { name: "VedAmrit", tech: "Python, Django REST Framework, PostgreSQL, Kotlin, OCR",
      info: "Contributed to an AI-powered Ayurvedic healthcare platform: backend functionality, patient data in PostgreSQL and OCR-based medical document processing.",
      link: "https://github.com/deepaksen2006/VedAmriti_gdc" },
    { name: "Sehat Sarthi (2025)", tech: "React.js, PHP, MySQL, REST APIs, Chatbot",
      info: "Rural healthcare platform with location-based access, real-time medicine availability, a multilingual voice-assisted chatbot and child vaccination tracking. Designed for low-connectivity areas." },
    { name: "VedOCR",tech: "Python, FastAPI, Tesseract OCR, PaddleOCR, PyMuPDF, OpenCV, and Uvicorn.", info:"VedOCR is a Python-based medical document processing system that uses OCR and FastAPI to extract, structure, and organize information from medical reports, making patient medical history easier to manage.",
      link: "https://github.com/Dipeshjain011/vedocr" },
    { name: "Gaussian",tech:"Python, OpenCV, NumPy, Matplotlib, FFT/DFT, Inverse Filtering, Wiener Filtering.",info: "A Python-based image restoration project that removes Gaussian blur from images using frequency-domain techniques. It improves image clarity and sharpness using Inverse Filtering and Wiener Filtering.",
      link: "https://github.com/Dipeshjain011/gaussian" }
  ],
  education: [
    { name: "B.Tech, Computer Science and Engineering (Minor: Cyber Security)",
      tech: "Sir Padampat Singhania University, Udaipur | Aug 2024 – Present",
      info: "Coursework: Software Engineering, UI/UX Development, Data Structures, C, C++, JavaScript, MySQL, Node.js, Express.js" }
  ],
  certifications: ["Ethical Hacking (TutuDude)", "Data Structures in C++ (Scaler Topics)", "Linux Administration (L&T EduTech)"],
  achievements: [
    "Smart Horizon Hackathon 2026, Semi-Finalist: advanced to national semi-finals; currently in the final stage",
    "College-Level Hackathon Winner",
    "3rd Place, Aravalli Build Championship (GDG Udaipur): won Rs. 40,000 as part of a four-member team",
    "Semi-Finalist, Build with Bharat 2.0, NIT Delhi (Team Saviours)",
    "3rd Place, Inter-University Hackathon",
    "Finalist, IdeaSprint (National Level), SPSU",
    "IDE Bootcamp (Education Minister Initiative): innovation, design thinking and entrepreneurship"
  ],
  roles: ["Full Stack Developer", "React.js Developer", "UI/UX Designer"],
    doors: [
    { name: "Frontend", color: "#2f4f8f", skills: "React.js, HTML5, CSS3, Tailwind CSS, Responsive Web Design",
      details: [
        { name: "React.js", info: "Builds the user interface from reusable components and updates the screen when data changes. Used in Sehat Sarthi." },
        { name: "HTML5", info: "Gives each page its structure: headings, forms, navigation and content." },
        { name: "CSS3", info: "Controls layout, colours, spacing and animations." },
        { name: "Tailwind CSS", info: "Utility classes for styling pages quickly and consistently." },
        { name: "Responsive Web Design", info: "Makes pages adjust to phones, tablets and computers." }
      ] },
    { name: "Backend", color: "#5b5470", skills: "Node.js, Express.js, PHP, Python, Django REST, FastAPI, MySQL, PostgreSQL",
      details: [
        { name: "Node.js", info: "Runs JavaScript on the server to handle requests and application logic." },
        { name: "Express.js", info: "A lightweight Node.js framework for creating routes and APIs." },
        { name: "PHP", info: "Server-side language for processing data and connecting to the database. Used in Sehat Sarthi." },
        { name: "Python and Django REST Framework", info: "Used to build APIs and backend logic. Used in VedAmrit." },
        { name: "FastAPI", info: "A fast Python framework for building APIs. Used in VedOCR." },
        { name: "REST APIs", info: "Let the frontend or app exchange data with the server. Used in Sehat Sarthi." },
        { name: "MySQL", info: "Relational database for storing application data. Used in Sehat Sarthi." },
        { name: "PostgreSQL", info: "Relational database used to store patient data in VedAmrit." },
        { name: "Database Design", info: "Planning tables and relationships so data stays organised and consistent." }
      ] },
    { name: "App Development", color: "#4f7054", skills: "Mobile app development, Kotlin",
      details: [
        { name: "Kotlin", info: "Modern language for building Android apps. Part of the VedAmrit tech stack." },
        { name: "REST API Integration", info: "Connects an app to the server so it can send and receive data." },
        { name: "Mobile-friendly UI", info: "Screens designed to be clear and easy to use on phones." }
      ] },
    { name: "UI / UX", color: "#9c512d", skills: "UI/UX Design, Responsive Web Design",
      details: [
        { name: "UI Design", info: "Planning layouts, colours and typography so screens are clear and consistent." },
        { name: "UX Design", info: "Designed user-centric workflows and wireframes for Sehat Sarthi, for low-connectivity areas." },
        { name: "Responsive Web Design", info: "Makes pages adjust to phones, tablets and computers." }
      ] }
  ],
  journey: [
    { year: 2026, title: "Hackathons", text: "Smart Horizon Hackathon 2026 national semi-finalist" },
    { year: 2025, title: "Sehat Sarthi", text: "Built a rural healthcare assistance platform" },
    { year: 2024, title: "B.Tech CSE begins", text: "Sir Padampat Singhania University, Udaipur (Minor: Cyber Security). Coursework: Software Engineering, UI/UX Development, Data Structures, C, C++, JavaScript, MySQL, Node.js, Express.js" }
  ],
  trophies: [
    { rank: "3rd", name: "Aravalli Build Championship", story: "GDG Udaipur: won Rs. 40,000 as part of a four-member team." },
    { rank: "Winner", name: "College-Level Hackathon", story: "Recognized for technical problem-solving and innovation." },
    { rank: "3rd", name: "Inter-University Hackathon", story: "Secured 3rd place." },
    { rank: "Semi-final", name: "Build with Bharat 2.0", story: "NIT Delhi: presented a technology solution with Team Saviours." },
    { rank: "Semi-final", name: "Smart Horizon 2026", story: "Advanced to national semi-finals; currently in the final stage." },
    { rank: "Finalist", name: "IdeaSprint", story: "National level, SPSU." }
  ]
};
// To show a project screenshot, add  shot: "assets/name.png"  to that project above.
