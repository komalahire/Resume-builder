// JSON Resume Schema
// Based on https://jsonresume.org/schema/

export const initialResumeData = {
  basics: {
    name: "John Doe",
    label: "Full Stack Developer",
    email: "john.doe@example.com",
    phone: "(123) 456-7890",
    url: "https://johndoe.com",
    summary:
      "Passionate software developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud technologies.",
    location: {
      city: "San Francisco",
      countryCode: "US",
      region: "California",
    },
    profiles: [
      {
        network: "LinkedIn",
        username: "johndoe",
        url: "https://linkedin.com/in/johndoe",
      },
      {
        network: "GitHub",
        username: "johndoe",
        url: "https://github.com/johndoe",
      },
    ],
  },
  work: [
    {
      name: "Tech Company Inc.",
      position: "Senior Full Stack Developer",
      startDate: "2021-01",
      endDate: "",
      summary:
        "Led development of customer-facing web applications. Improved performance by 40% through optimization.",
      highlights: [
        "Built scalable microservices architecture",
        "Mentored junior developers",
        "Implemented CI/CD pipelines",
      ],
    },
    {
      name: "StartUp Solutions",
      position: "Full Stack Developer",
      startDate: "2019-06",
      endDate: "2020-12",
      summary: "Developed features for SaaS platform serving 10,000+ users.",
      highlights: [
        "Created RESTful APIs using Node.js",
        "Built responsive UI with React",
        "Integrated third-party services",
      ],
    },
  ],
  education: [
    {
      institution: "University of Technology",
      area: "Computer Science",
      studyType: "Bachelor of Science",
      startDate: "2015-09",
      endDate: "2019-05",
      score: "3.8",
      courses: [],
    },
  ],
  skills: [
    {
      name: "Frontend",
      keywords: [
        "React",
        "JavaScript",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Vue.js",
      ],
    },
    {
      name: "Backend",
      keywords: ["Node.js", "Python", "Express", "MongoDB", "PostgreSQL"],
    },
    {
      name: "DevOps",
      keywords: ["Docker", "AWS", "CI/CD", "Git", "Linux"],
    },
  ],
  languages: [
    {
      language: "English",
      fluency: "Native speaker",
    },
    {
      language: "Spanish",
      fluency: "Professional working proficiency",
    },
  ],
  interests: [],
  references: [],
  projects: [],
  awards: [],
  publications: [],
  volunteer: [],
  certificates: [],
};
