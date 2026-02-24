/* ============================================
   JOB DESCRIPTION ANALYZER
   ============================================ */

import { AnalysisResult } from "@/app/types";

const SKILL_KEYWORDS: Record<string, string[]> = {
  "JavaScript": ["javascript", "js", "es6", "es2015+"],
  "TypeScript": ["typescript", "ts"],
  "React": ["react", "react.js", "reactjs"],
  "Next.js": ["next.js", "nextjs", "next"],
  "Node.js": ["node.js", "nodejs", "node"],
  "Python": ["python", "py"],
  "Java": ["java"],
  "Go": ["golang", "go"],
  "Rust": ["rust"],
  "C++": ["c++", "cpp"],
  "C#": ["c#", "csharp", ".net"],
  "SQL": ["sql", "mysql", "postgresql", "sqlite"],
  "MongoDB": ["mongodb", "mongo"],
  "PostgreSQL": ["postgresql", "postgres"],
  "Redis": ["redis"],
  "Docker": ["docker", "containerization"],
  "Kubernetes": ["kubernetes", "k8s"],
  "AWS": ["aws", "amazon web services"],
  "Azure": ["azure", "microsoft azure"],
  "GCP": ["gcp", "google cloud"],
  "GraphQL": ["graphql"],
  "REST API": ["rest", "restful", "api"],
  "Git": ["git", "github", "gitlab"],
  "CI/CD": ["ci/cd", "cicd", "jenkins", "github actions"],
  "Agile": ["agile", "scrum", "kanban"],
  "System Design": ["system design", "architecture", "scalability"],
  "DSA": ["algorithms", "data structures", "dsa", "leetcode"],
  "Machine Learning": ["machine learning", "ml", "ai", "artificial intelligence"],
  "Testing": ["testing", "jest", "cypress", "unit test", "e2e"],
  "CSS": ["css", "scss", "sass", "tailwind", "styled-components"],
  "HTML": ["html", "html5"],
};

export function analyzeJobDescription(jobDescription: string): AnalysisResult {
  const lowerDesc = jobDescription.toLowerCase();
  
  // Extract skills
  const foundSkills: string[] = [];
  Object.entries(SKILL_KEYWORDS).forEach(([skill, keywords]) => {
    if (keywords.some(keyword => lowerDesc.includes(keyword.toLowerCase()))) {
      foundSkills.push(skill);
    }
  });

  // If no skills found, add some defaults based on common tech roles
  if (foundSkills.length === 0) {
    foundSkills.push("JavaScript", "React", "Node.js", "System Design", "DSA");
  }

  // Calculate base readiness score (simulated)
  const baseScore = Math.min(50 + foundSkills.length * 5, 75);

  // Generate 7-day plan
  const sevenDayPlan = generateSevenDayPlan(foundSkills);

  // Generate round checklist
  const roundChecklist = generateRoundChecklist(foundSkills);

  // Generate 10 questions
  const tenQuestions = generateQuestions(foundSkills);

  // Determine weak and strong areas
  const weakAreas = foundSkills.slice(0, Math.ceil(foundSkills.length / 2));
  const strongAreas = foundSkills.slice(Math.ceil(foundSkills.length / 2));

  return {
    readinessScore: baseScore,
    skills: foundSkills,
    sevenDayPlan,
    roundChecklist,
    tenQuestions,
    weakAreas,
    strongAreas,
  };
}

function generateSevenDayPlan(skills: string[]): string[] {
  return [
    `Day 1: Review ${skills[0] || "core concepts"} fundamentals and practice 3 problems`,
    `Day 2: Deep dive into ${skills[1] || "system design"} with architecture patterns`,
    `Day 3: Practice ${skills[2] || "coding"} challenges and optimize solutions`,
    `Day 4: Study ${skills[3] || "database"} concepts and query optimization`,
    `Day 5: Mock interview focusing on ${skills.slice(0, 3).join(", ") || "technical skills"}`,
    `Day 6: Review ${skills[4] || "behavioral"} questions and company research`,
    `Day 7: Final review, light practice, and rest before interview`,
  ];
}

function generateRoundChecklist(skills: string[]): string[] {
  return [
    "Update resume with relevant projects",
    `Prepare ${skills[0] || "technical"} project demos`,
    "Research company culture and values",
    "Practice elevator pitch (2 minutes)",
    `Review ${skills.slice(0, 2).join(" and ") || "core"} concepts`,
    "Prepare questions for interviewers",
    "Test video/audio setup (if virtual)",
    "Plan interview day logistics",
  ];
}

function generateQuestions(skills: string[]): string[] {
  const questions = [
    `Explain how you would implement ${skills[0] || "a key feature"} in a production environment.`,
    `What are the trade-offs when using ${skills[1] || "different technologies"}?`,
    `Describe a challenging problem you solved using ${skills[2] || "your skills"}.`,
    `How do you optimize performance in ${skills[3] || "your applications"}?`,
    `Explain the architecture of a recent project you worked on.`,
    `How do you handle errors and edge cases in ${skills[0] || "your code"}?`,
    `What testing strategies do you use for ${skills[1] || "your projects"}?`,
    `How do you stay updated with ${skills[2] || "technology"} trends?`,
    `Describe a time you had to learn a new technology quickly.`,
    `Why do you want to join this company and role?`,
  ];
  return questions;
}

export function calculateAdjustedScore(
  baseScore: number,
  skillConfidenceMap: Record<string, "know" | "practice">,
  totalSkills: number
): number {
  let adjustment = 0;
  Object.values(skillConfidenceMap).forEach((confidence) => {
    if (confidence === "know") {
      adjustment += 2;
    } else {
      adjustment -= 2;
    }
  });

  // Ensure score stays within 0-100 bounds
  return Math.max(0, Math.min(100, baseScore + adjustment));
}
