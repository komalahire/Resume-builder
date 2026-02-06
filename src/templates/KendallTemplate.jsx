import "./KendallTemplate.css";

function KendallTemplate({ data }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "Present";
    const [year, month] = dateStr.split("-");
    return `${month}/${year}`;
  };

  return (
    <div className="kendall-template">
      <div className="kendall-container">
        {/* Left Sidebar */}
        <aside className="kendall-sidebar">
          {/* Profile */}
          <section className="kendall-profile">
            <h1>{data.basics.name}</h1>
            <h2>{data.basics.label}</h2>
          </section>

          {/* Contact */}
          <section className="kendall-section">
            <h3>Contact</h3>
            <div className="kendall-contact">
              {data.basics.email && (
                <div className="contact-item">
                  <span className="icon">✉</span>
                  <a href={`mailto:${data.basics.email}`}>
                    {data.basics.email}
                  </a>
                </div>
              )}
              {data.basics.phone && (
                <div className="contact-item">
                  <span className="icon">☎</span>
                  <span>{data.basics.phone}</span>
                </div>
              )}
              {data.basics.url && (
                <div className="contact-item">
                  <span className="icon">🌐</span>
                  <a href={data.basics.url}>{data.basics.url}</a>
                </div>
              )}
              {data.basics.location && (
                <div className="contact-item">
                  <span className="icon">📍</span>
                  <span>
                    {data.basics.location.city}, {data.basics.location.region}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <section className="kendall-section">
              <h3>Skills</h3>
              {data.skills.map((skill, index) => (
                <div key={index} className="kendall-skill">
                  <h4>{skill.name}</h4>
                  <ul>
                    {skill.keywords.map((keyword, idx) => (
                      <li key={idx}>{keyword}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {/* Languages */}
          {data.languages && data.languages.length > 0 && (
            <section className="kendall-section">
              <h3>Languages</h3>
              <ul className="kendall-languages">
                {data.languages.map((lang, index) => (
                  <li key={index}>
                    <strong>{lang.language}</strong>
                    <span>{lang.fluency}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>

        {/* Main Content */}
        <main className="kendall-main">
          {/* Summary */}
          {data.basics.summary && (
            <section className="kendall-section">
              <h3>About</h3>
              <p className="kendall-summary">{data.basics.summary}</p>
            </section>
          )}

          {/* Work Experience */}
          {data.work && data.work.length > 0 && (
            <section className="kendall-section">
              <h3>Work Experience</h3>
              {data.work.map((job, index) => (
                <div key={index} className="kendall-job">
                  <div className="job-header">
                    <div>
                      <h4>{job.position}</h4>
                      <p className="company">{job.name}</p>
                    </div>
                    <span className="dates">
                      {formatDate(job.startDate)} - {formatDate(job.endDate)}
                    </span>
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
            <section className="kendall-section">
              <h3>Education</h3>
              {data.education.map((edu, index) => (
                <div key={index} className="kendall-education">
                  <div className="edu-header">
                    <div>
                      <h4>
                        {edu.studyType} in {edu.area}
                      </h4>
                      <p className="institution">{edu.institution}</p>
                    </div>
                    <span className="dates">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </span>
                  </div>
                </div>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default KendallTemplate;
