export type Education = {
  id: string;
  institution: string;
  degree: string; // "B.Tech in Computer Science"
  location: string;
  period: string; // "2021 – 2025"
  grade?: string; // "CGPA 9.19.7 / 10"
  coursework?: string[]; // keep to 4-6 relevant ones
};

export type Certification = {
  name: string;
  issuer: string;
  date: string; // "Mar 2025"
  validUntil?: string;
  url?: string; // credential / verification link
};

export const education: Education[] = [
  {
    id: "university",
    institution: "Heritage Institute of Technology",
    degree: "B.Tech in Electronics and Communication Engineering",
    location: "Kolkata, India",
    period: "2021 – 2025",
    grade: "CGPA 9.19 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Relational Database Management Systems",
      "Computer Networks",
      "Machine Learning"
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Oct 2026",
    url: "https://www.credly.com/badges/a876371d-ed0d-48a8-b091-bb9d5fb89075/linked_in_profile",
  },
  {
    name: "Claude Certified Architect - Foundations",
    issuer: "Anthropic",
    date: "June 2026",
    url: "https://www.credly.com/badges/acc91031-b3c2-4b9d-a4f7-0ad55e703a6d/linked_in_profile",
  },
  
];