const handles = { github: "ManishaBose", leetcode: "ManishaBose" }
export const profile = {
  name: "Manisha Bose",
  role: "Software engineer",
  email: "manisha.bose149@gmail.com",
  resume: "/Manisha_Bose_Resume.pdf",
  photo: "/me.jpg", // file in /public, change to your filename
  handles,
  headline: {
    before: "I build software. I solve problems. I make things",
    accent: "work",
    after: ".",
  },
  subtext:
    "Software engineer driven by curiosity and a passion for building things that matter.",
  tags: [
    "Backend Engineering",
    "Frontend Development",
    "AI Agents",
    "Software Architecture",
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/manishabose/" },
    { label: "GitHub", href: `https://github.com/${handles.github}` },
    { label: "LeetCode", href: `https://leetcode.com/u/${handles.leetcode}/` },
    { label: "Instagram", href: "https://www.instagram.com/m.a.n.i.s.h.a_14/" },
  ],

  philosophy: {
    before: "Curious about how things work. Obsessed with making them work",
    accent: "better",
    after: ".",
  },

  quote: {
    text: "Life is but a sequence of days.",
    author: "Chung Ju-yung",
    note: "founder of the Hyundai Group",
    href: "https://www.google.com/search?kgmid=%2Fm%2F02kl6j&q=Life+is+but+a+sequence+of+days.+chung+hyundai+founder+chung+ju-yung",
  },
};