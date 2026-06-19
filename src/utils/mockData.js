export const analyzeCareer = async (file, portfolioUrl) => {
  // Simulate network request
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  return {
    careerPaths: [
      {
        title: "AI Engineer / ML Ops",
        match: 95,
        description: "Given your background in modern tech and problem solving, transitioning to AI is a natural fit. High market demand.",
        demand: "Very High",
        salary: "$130k - $200k"
      },
      {
        title: "Full Stack Developer",
        match: 88,
        description: "Your portfolio shows strong frontend skills. Adding scalable backend architectures will make you highly competitive.",
        demand: "High",
        salary: "$110k - $160k"
      },
      {
        title: "Cloud Architect",
        match: 75,
        description: "Building on your web development foundation, managing cloud infrastructure is a lucrative next step.",
        demand: "High",
        salary: "$140k - $190k"
      }
    ],
    improvements: [
      "Include more quantitative results in your resume (e.g., 'Improved load time by 30%').",
      "Your portfolio could use a dedicated section for case studies, not just links to code.",
      "Add automated testing (Jest, Cypress) to your visible public repositories."
    ],
    nextSteps: [
      {
        tech: "Python & TensorFlow / PyTorch",
        reason: "Essential for moving into the AI engineering space."
      },
      {
        tech: "Docker & Kubernetes",
        reason: "Containerization is critical for modern deployment."
      },
      {
        tech: "System Design",
        reason: "Required for senior-level engineering interviews."
      }
    ]
  };
};
