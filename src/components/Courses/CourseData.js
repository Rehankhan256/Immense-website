
import basicEnglish from "../../assets/basicEnglish.jpeg";
import advancedEnglish from "../../assets/advanceEnglish.jpeg";
import officeAutomation from "../../assets/officeAutomation.jpeg";
import tallyPrime from "../../assets/tallyPrime.jpeg";

export const courses = [
  {
    id: 1,
    title: "Basic English",
    duration: "45 days",
    level: "Beginner",
    category: "English",
    description:
      "Build confidence in grammar, vocabulary, reading, writing, and daily conversations.",
    image: basicEnglish,
    options: [
      "Sentence Formation Skills",
      "Accuracy in English Grammar",
      "Speaking Practice & Exercises",
      "Confidence Building",
      "Interview Preparation",
      "Self-Introduction Mastery",
    ],
  },
  {
    id: 2,
    title: "Advanced English Speaking",
    duration: "2 Months",
    level: "Advanced",
    category: "English",
    description:
      "Improve fluency, pronunciation, interview skills, public speaking, and personality development.",
    image: advancedEnglish,
    options: [
      "Improve Listening Skills",
      "Role Play Sessions",
      "Remove Hesitation while speaking",
      "Presentation Skills",
      "Leadership Development",
      "Public Speaking",
      "Real-Life Conversations",
      "Practical Enhancement",
      "Art of Living Skills",
      "Financial Literacy Basics",
    ],
  },
  {
    id: 3,
    title: "Office Automation [Professional]",
    duration: "2 Months",
    level: "Beginner",
    category: "Computer",
    description:
      "Learn Windows, MS Word, Excel, PowerPoint, Internet, Email, and typing skills.",
    image: officeAutomation,
    options: [
      "Computer Office Automation",
      "Basic Computer for Kids",
      "Smart Accounting",
      "Graphics Designing",
      "Full MIS (For Office Use Only)",
    ],
  },
  {
    id: 4,
    title: "Tally Prime",
    duration: "2 Months",
    level: "Professional",
    category: "Accounting",
    description:
      "Master Tally Prime, GST, accounting, inventory management, and business reporting.",
    image: tallyPrime,
    options: [
      "Company Creation",
      "Ledger Creation",
      "Sales and Purchase Entry",
      "Assets Entry Creation",
      "GST Tax Entry",
      "TDS Tax Entry",
      "Salary Sheet Entry Creation",
      "Item Sales and Purchase Entry",
    ],
  },
];
