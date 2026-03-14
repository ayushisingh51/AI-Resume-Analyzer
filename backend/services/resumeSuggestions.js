function generateSuggestions(resumeText, missingSkills) {

  const suggestions = [];

  if (missingSkills.length > 0) {
    suggestions.push(
      `Consider adding projects or experience with: ${missingSkills.join(", ")}`
    );
  }

  if (!resumeText.toLowerCase().includes("project")) {
    suggestions.push("Add at least one strong project section.");
  }

  if (!resumeText.match(/\d+/)) {
    suggestions.push(
      "Use numbers to quantify achievements (e.g., improved performance by 30%)."
    );
  }

  if (!resumeText.toLowerCase().includes("experience")) {
    suggestions.push(
      "Add an experience or internship section."
    );
  }

  if (!resumeText.toLowerCase().includes("github")) {
    suggestions.push(
      "Include GitHub or portfolio links."
    );
  }

  return suggestions;
}

module.exports = generateSuggestions;