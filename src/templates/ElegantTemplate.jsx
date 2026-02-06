import "./ElegantTemplate.css";

function ElegantTemplate({ data }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "Present";
    const [year, month] = dateStr.split("-");
    return `${month}/${year}`;
  };

  return (
    <div className="elegant-template">
      {/* Header */}
      <header className="elegant-header">
        <div className="header-content">
          <h1>{data.basics.name}</h1>
          <div className="header-divider"></div>
          <h2>{data.basics.label}</h2>
        </div>
        <div className="header-contact">
          {data.basics.email && <span>✉ {data.basics.email}</span>}
          {data.basics.phone && <span>☎ {data.basics.phone}</span>}
          {data.basics.location && (
            <span>
              📍 {data.basics.location.city}, {data.basics.location.region}
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {data.basics.summary && (
        <section className="elegant-section summary-section">
          <p className="elegant-summary">{data.basics.summary}</p>
        </section>
      )}

      {/* Two Column Layout */}
      <div className="elegant-content">
        {/* Left Column - Work Experience */}
        <div className="elegant-left">
          {data.work && data.work.length > 0 && (
            <section className="elegant-section">
              <h3 className="section-title">Work Experience</h3>
              {data.work.map((job, index) => (
                <div key={index} className="elegant-job">
                  <div className="job-header">
                    <div>
                      <h4 className="job-position">{job.position}</h4>
                      <p className="job-company">{job.name}</p>
                    </div>
                    <div className="job-dates">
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
            <section className="elegant-section">
              <h3 className="section-title">Education</h3>
              {data.education.map((edu, index) => (
                <div key={index} className="elegant-education">
                  <h4>
                    {edu.studyType} in {edu.area}
                  </h4>
                  <p className="institution">{edu.institution}</p>
                  <p className="edu-dates">
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Right Column - Skills */}
        <div className="elegant-right">
          {data.skills && data.skills.length > 0 && (
            <section className="elegant-section">
              <h3 className="section-title">Skills</h3>
              {data.skills.map((skill, index) => (
                <div key={index} className="skill-category">
                  <h4 className="skill-name">{skill.name}</h4>
                  <ul className="skill-list">
                    {skill.keywords.map((keyword, idx) => (
                      <li key={idx}>{keyword}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default ElegantTemplate;
