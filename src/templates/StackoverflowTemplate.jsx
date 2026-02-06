import "./StackoverflowTemplate.css";

function StackoverflowTemplate({ data }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "Present";
    const [year, month] = dateStr.split("-");
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${months[parseInt(month) - 1]} ${year}`;
  };

  return (
    <div className="stackoverflow-template">
      {/* Header */}
      <header className="so-header">
        <h1>{data.basics.name}</h1>
        <h2>{data.basics.label}</h2>
      </header>

      {/* Contact Bar */}
      <div className="so-contact-bar">
        {data.basics.email && <span>✉ {data.basics.email}</span>}
        {data.basics.phone && <span>☎ {data.basics.phone}</span>}
        {data.basics.location && (
          <span>
            📍 {data.basics.location.city}, {data.basics.location.region}
          </span>
        )}
        {data.basics.url && (
          <span>
            🌐 <a href={data.basics.url}>{data.basics.url}</a>
          </span>
        )}
      </div>

      <div className="so-content">
        {/* Summary */}
        {data.basics.summary && (
          <section className="so-section">
            <h3>Summary</h3>
            <p className="so-summary">{data.basics.summary}</p>
          </section>
        )}

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <section className="so-section">
            <h3>Skills</h3>
            <div className="so-skills-grid">
              {data.skills.map((skill, index) => (
                <div key={index} className="so-skill-group">
                  <h4>{skill.name}</h4>
                  <div className="so-skill-tags">
                    {skill.keywords.map((keyword, idx) => (
                      <span key={idx} className="so-tag">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Work Experience */}
        {data.work && data.work.length > 0 && (
          <section className="so-section">
            <h3>Work Experience</h3>
            {data.work.map((job, index) => (
              <div key={index} className="so-job">
                <div className="so-job-header">
                  <div className="so-job-left">
                    <h4>{job.position}</h4>
                    <p className="so-company">{job.name}</p>
                  </div>
                  <div className="so-job-right">
                    <span className="so-dates">
                      {formatDate(job.startDate)} - {formatDate(job.endDate)}
                    </span>
                  </div>
                </div>
                {job.summary && <p className="so-job-summary">{job.summary}</p>}
                {job.highlights && job.highlights.length > 0 && (
                  <ul className="so-highlights">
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
          <section className="so-section">
            <h3>Education</h3>
            {data.education.map((edu, index) => (
              <div key={index} className="so-education">
                <div className="so-edu-header">
                  <div className="so-edu-left">
                    <h4>
                      {edu.studyType} in {edu.area}
                    </h4>
                    <p className="so-institution">{edu.institution}</p>
                  </div>
                  <div className="so-edu-right">
                    <span className="so-dates">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Languages */}
        {data.languages && data.languages.length > 0 && (
          <section className="so-section">
            <h3>Languages</h3>
            <div className="so-languages">
              {data.languages.map((lang, index) => (
                <div key={index} className="so-language">
                  <strong>{lang.language}</strong>: {lang.fluency}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default StackoverflowTemplate;
