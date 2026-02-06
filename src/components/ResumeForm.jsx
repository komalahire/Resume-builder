import { useState } from "react";
import "./ResumeForm.css";

function ResumeForm({ resumeData, setResumeData }) {
  const [activeSection, setActiveSection] = useState("basics");

  const handleBasicsChange = (field, value) => {
    setResumeData({
      ...resumeData,
      basics: {
        ...resumeData.basics,
        [field]: value,
      },
    });
  };

  const handleLocationChange = (field, value) => {
    setResumeData({
      ...resumeData,
      basics: {
        ...resumeData.basics,
        location: {
          ...resumeData.basics.location,
          [field]: value,
        },
      },
    });
  };

  const handleWorkChange = (index, field, value) => {
    const newWork = [...resumeData.work];
    newWork[index] = { ...newWork[index], [field]: value };
    setResumeData({ ...resumeData, work: newWork });
  };

  const addWorkExperience = () => {
    setResumeData({
      ...resumeData,
      work: [
        ...resumeData.work,
        {
          name: "",
          position: "",
          startDate: "",
          endDate: "",
          summary: "",
          highlights: [],
        },
      ],
    });
  };

  const removeWorkExperience = (index) => {
    const newWork = resumeData.work.filter((_, i) => i !== index);
    setResumeData({ ...resumeData, work: newWork });
  };

  const handleSkillChange = (index, field, value) => {
    const newSkills = [...resumeData.skills];
    if (field === "keywords") {
      newSkills[index] = {
        ...newSkills[index],
        keywords: value.split(",").map((s) => s.trim()),
      };
    } else {
      newSkills[index] = { ...newSkills[index], [field]: value };
    }
    setResumeData({ ...resumeData, skills: newSkills });
  };

  const addSkill = () => {
    setResumeData({
      ...resumeData,
      skills: [...resumeData.skills, { name: "", keywords: [] }],
    });
  };

  const removeSkill = (index) => {
    const newSkills = resumeData.skills.filter((_, i) => i !== index);
    setResumeData({ ...resumeData, skills: newSkills });
  };

  return (
    <div className="resume-form">
      <h2>Edit Resume</h2>

      <div className="form-tabs">
        <button
          className={activeSection === "basics" ? "active" : ""}
          onClick={() => setActiveSection("basics")}
        >
          Basics
        </button>
        <button
          className={activeSection === "work" ? "active" : ""}
          onClick={() => setActiveSection("work")}
        >
          Work Experience
        </button>
        <button
          className={activeSection === "skills" ? "active" : ""}
          onClick={() => setActiveSection("skills")}
        >
          Skills
        </button>
      </div>

      <div className="form-content">
        {activeSection === "basics" && (
          <div className="form-section">
            <h3>Basic Information</h3>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={resumeData.basics.name}
                onChange={(e) => handleBasicsChange("name", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Job Title</label>
              <input
                type="text"
                value={resumeData.basics.label}
                onChange={(e) => handleBasicsChange("label", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={resumeData.basics.email}
                onChange={(e) => handleBasicsChange("email", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                value={resumeData.basics.phone}
                onChange={(e) => handleBasicsChange("phone", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Summary</label>
              <textarea
                rows="4"
                value={resumeData.basics.summary}
                onChange={(e) => handleBasicsChange("summary", e.target.value)}
              />
            </div>

            <h4>Location</h4>
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                value={resumeData.basics.location.city}
                onChange={(e) => handleLocationChange("city", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Region/State</label>
              <input
                type="text"
                value={resumeData.basics.location.region}
                onChange={(e) => handleLocationChange("region", e.target.value)}
              />
            </div>
          </div>
        )}

        {activeSection === "work" && (
          <div className="form-section">
            <h3>Work Experience</h3>

            {resumeData.work.map((job, index) => (
              <div key={index} className="work-item">
                <div className="item-header">
                  <h4>Job {index + 1}</h4>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeWorkExperience(index)}
                  >
                    Remove
                  </button>
                </div>

                <div className="form-group">
                  <label>Company Name</label>
                  <input
                    type="text"
                    value={job.name}
                    onChange={(e) =>
                      handleWorkChange(index, "name", e.target.value)
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Position</label>
                  <input
                    type="text"
                    value={job.position}
                    onChange={(e) =>
                      handleWorkChange(index, "position", e.target.value)
                    }
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Start Date (YYYY-MM)</label>
                    <input
                      type="text"
                      placeholder="2020-01"
                      value={job.startDate}
                      onChange={(e) =>
                        handleWorkChange(index, "startDate", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>End Date (YYYY-MM or leave empty for current)</label>
                    <input
                      type="text"
                      placeholder="2023-12 or empty"
                      value={job.endDate}
                      onChange={(e) =>
                        handleWorkChange(index, "endDate", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Summary</label>
                  <textarea
                    rows="3"
                    value={job.summary}
                    onChange={(e) =>
                      handleWorkChange(index, "summary", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn-add"
              onClick={addWorkExperience}
            >
              + Add Work Experience
            </button>
          </div>
        )}

        {activeSection === "skills" && (
          <div className="form-section">
            <h3>Skills</h3>

            {resumeData.skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="item-header">
                  <h4>Skill Category {index + 1}</h4>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeSkill(index)}
                  >
                    Remove
                  </button>
                </div>

                <div className="form-group">
                  <label>Category Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Frontend, Backend"
                    value={skill.name}
                    onChange={(e) =>
                      handleSkillChange(index, "name", e.target.value)
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Skills (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="React, JavaScript, HTML"
                    value={skill.keywords.join(", ")}
                    onChange={(e) =>
                      handleSkillChange(index, "keywords", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}

            <button type="button" className="btn-add" onClick={addSkill}>
              + Add Skill Category
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeForm;
