const extractTextFromPDF = require("../services/resumeParser");
const { calculateATSScore } = require("../services/atsScorer");
const generateSuggestions = require("../services/resumeSuggestions");

const analyzeResume = async (req, res) => {

  try {

    const filePath = req.file.path;
    const jobDescription = req.body.jobDescription;

    // 1️⃣ Extract resume text
    const resumeText = await extractTextFromPDF(filePath);
    // Resume section detection
const sections = {
  education: resumeText.toLowerCase().includes("education"),
  projects: resumeText.toLowerCase().includes("project"),
  experience: resumeText.toLowerCase().includes("experience"),
  skills: resumeText.toLowerCase().includes("skills")
};
    // 2️⃣ Extract resume skills
    const resumeSkills = resumeText
      .toLowerCase()
      .match(/\b(html|css|javascript|react|node|express|mongodb|java|c\+\+|git|sql)\b/g) || [];

      // Keyword frequency
const keywordStrength = {};

resumeSkills.forEach(skill => {
  const regex = new RegExp(skill, "gi");
  const matches = resumeText.match(regex);
  keywordStrength[skill] = matches ? matches.length : 0;
});

    // 3️⃣ Extract job skills
    const knownSkills = [
  "html","css","javascript","react","node","express","mongodb",
  "java","c++","git","sql","python","docker","aws","kubernetes"
];

const jobSkills = jobDescription
  .toLowerCase()
  .replace(/[^a-z0-9#+.]/g," ")
  .split(/\s+/)
  .filter(word => knownSkills.includes(word));

    // 4️⃣ Calculate ATS
    const { score, matched, missing } =
      calculateATSScore(resumeSkills, jobSkills);

    // 5️⃣ Generate suggestions
    const suggestions = generateSuggestions(resumeText, missing);



res.json({
  resumeText,
  atsScore: score,
  resumeSkills: matched,
  missingSkills: missing,
  suggestions,
  sections,
  keywordStrength
});

  } catch (error) {

    console.error(error);
    res.status(500).json({ error: "Resume analysis failed" });

  }
  

};

module.exports = { analyzeResume };