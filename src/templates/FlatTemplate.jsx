import "./FlatTemplate.css";

function FlatTemplate({ data }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "Present";
    const [year, month] = dateStr.split("-");
    return `${month}/${year}`;
  };

  return (
    <div className="flat-template">
      {/* Header */}
      <header className="flat-header">
        <h1>{data.basics.name}</h1>
        <h2>{data.basics.label}</h2>
        <div className="flat-contact">
          {data.basics.email && <span>{data.basics.email}</span>}
          {data.basics.phone && <span>{data.basics.phone}</span>}
          {data.basics.location && (
            <span>
              {data.basics.location.city}, {data.basics.location.region}
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {data.basics.summary && (
        <section className="flat-section">
          <h3>Summary</h3>
          <p>{data.basics.summary}</p>
        </section>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <section className="flat-section">
          <h3>Skills</h3>
          <div className="flat-skills">
            {data.skills.map((skill, index) => (
              <div key={index} className="flat-skill-category">
                <strong>{skill.name}:</strong>{" "}
                <span>{skill.keywords.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Work Experience */}
      {data.work && data.work.length > 0 && (
        <section className="flat-section">
          <h3>Work Experience</h3>
          {data.work.map((job, index) => (
            <div key={index} className="flat-job">
              <div className="flat-job-header">
                <div>
                  <h4>{job.position}</h4>
                  <p className="company">{job.name}</p>
                </div>
                <div className="dates">
                  {formatDate(job.startDate)} - {formatDate(job.endDate)}
                </div>
              </div>
              {job.summary && <p className="job-summary">{job.summary}</p>}
              {job.highlights && job.highlights.length > 0 && (
                <ul className="job-highlights">
                  {job.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <section className="flat-section">
          <h3>Education</h3>
          {data.education.map((edu, index) => (
            <div key={index} className="flat-education">
              <h4>
                {edu.studyType} in {edu.area}
              </h4>
              <p>{edu.institution}</p>
              <p className="dates">
                {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
              </p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default FlatTemplate;
