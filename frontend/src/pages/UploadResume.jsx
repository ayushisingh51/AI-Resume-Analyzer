import React, { useState } from "react";
import { uploadResume } from "../../services/api";
import "../App.css";

function UploadResume() {

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resumeSkills, setResumeSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [sections, setSections] = useState({});
  const [keywordStrength, setKeywordStrength] = useState({});
  const handleUpload = async () => {

    if (!file) {
      alert("Please select a resume");
      return;
    }

    setLoading(true);

    // reset previous results
    setResumeText("");
    setScore(null);
    setResumeSkills([]);
    setMissingSkills([]);
    setSuggestions([]);
    setSections({});

    try {

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

      const result = await uploadResume(formData);

      console.log("API Result:", result);

      setResumeText(result.resumeText || "");
      setScore(result.atsScore ?? 0);
      setResumeSkills(result.resumeSkills || []);
      setMissingSkills(result.missingSkills || []);
      setSuggestions(result.suggestions || []);
      setSections(result.sections || {});
      const [keywordStrength, setKeywordStrength] = useState({});

    } catch (error) {

      console.error(error);
      alert("Resume analysis failed");

    }

    setLoading(false);
  };

  return (
    <div className="container">

      <h1 className="title">AI Resume Analyzer</h1>

      {/* Upload Section */}
      <div className="upload-section">

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <textarea
          placeholder="Paste Job Description"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />

        <button onClick={handleUpload}>
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

      </div>

      {/* Results */}
      {score !== null && (

        <div className="results">

          {/* ATS SCORE */}
          <div className="score-card">

            <h2>ATS Score</h2>

            <div className="score-bar">
              <div
                className="score-fill"
                style={{ width: `${score}%` }}
              />
            </div>

            <p className="score-text">{score}%</p>

          </div>

          {/* SKILLS */}
          <div className="skills-section">

            {/* Detected Skills */}
            <div className="skills-card">
              <h3>Detected Skills</h3>

              <div className="skills-list">
                {resumeSkills.length > 0 ? (
                  resumeSkills.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p>No skills detected</p>
                )}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="skills-card">
              <h3>Missing Skills</h3>

              <div className="skills-list">
                {missingSkills.length > 0 ? (
                  missingSkills.map((skill, index) => (
                    <span key={index} className="skill-tag missing">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p>No missing skills 🎉</p>
                )}
              </div>
            </div>

          </div>

          {/* SUGGESTIONS */}
          {suggestions.length > 0 && (

            <div className="skills-card" style={{ marginTop: "30px" }}>

              <h3>Resume Suggestions</h3>

              <ul>
                {suggestions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

            </div>

          )}

          {/* SECTION ANALYZER */}
          {Object.keys(sections).length > 0 && (

            <div className="skills-card" style={{ marginTop: "30px" }}>

              <h3>Resume Sections</h3>

              <ul>
                <li>Education: {sections.education ? "✅" : "❌"}</li>
                <li>Projects: {sections.projects ? "✅" : "❌"}</li>
                <li>Experience: {sections.experience ? "✅" : "❌"}</li>
                <li>Skills: {sections.skills ? "✅" : "❌"}</li>
              </ul>

            </div>

          )}

          {Object.keys(keywordStrength).length > 0 && (

  <div className="skills-card" style={{ marginTop: "30px" }}>

    <h3>Keyword Strength</h3>

    {Object.entries(keywordStrength).map(([skill, count]) => (

      <div key={skill} style={{ marginBottom: "10px" }}>

        <strong>{skill}</strong>

        <div className="score-bar">
          <div
            className="score-fill"
            style={{ width: `${Math.min(count * 20, 100)}%` }}
          />
        </div>

      </div>

    ))}

  </div>

)}

        </div>

      )}

    </div>
  );
}

export default UploadResume;