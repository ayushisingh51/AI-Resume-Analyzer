const skillsDatabase = [
  "javascript",
  "react",
  "node.js",
  "node",
  "express",
  "mongodb",
  "python",
  "java",
  "c++",
  "sql",
  "html",
  "css",
  "git",
  "github",
  "docker",
  "kubernetes",
  "aws",
  "data structures",
  "algorithms",
  "dbms",
  "machine learning"
];

const extractSkills = (text) => {

  const lowerText = text.toLowerCase();

  const foundSkills = skillsDatabase.filter(skill =>
    lowerText.includes(skill)
  );

  return foundSkills;

};

module.exports = { extractSkills };