const calculateATSScore = (resumeSkills, jobSkills) => {

  const matched = jobSkills.filter(skill =>
    resumeSkills.includes(skill)
  );

  const missing = jobSkills.filter(skill =>
    !resumeSkills.includes(skill)
  );

  const score = Math.round((matched.length / jobSkills.length) * 100);

  return {
    score,
    matched,
    missing
  };
};

module.exports = { calculateATSScore };