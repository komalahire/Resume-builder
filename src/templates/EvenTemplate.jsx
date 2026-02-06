import "./EvenTemplate.css";

function EvenTemplate({ data }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "Present";
    const [year, month] = dateStr.split("-");
    return `${month}/${year}`;
  };

  return (
    <div className="even-template">
      {/* Header */}
      <header className="even-header">
        <h1>{data.basics.name}</h1>
        <div className="even-title">{data.basics.label}</div>
        {data.basics.summary && (
          <p className="even-intro">{data.basics.summary}</p>
        )}
      </header>

      {/* Two Column Layout */}
      <div className="even-body">
        {/* Left Column */}
        <div className="even-left">
          {/* Contact */}
          <section className="even-section">
            <h2>Contact</h2>
            <div className="even-contact">
              {data.basics.email && (
                <div className="even-contact-item">
                  <strong>Email</strong>
                  <a href={`mailto:${data.basics.email}`}>
                    {data.basics.email}
                  </a>
                </div>
              )}
              {data.basics.phone && (
                <div className="even-contact-item">
                  <strong>Phone</strong>
                  <span>{data.basics.phone}</span>
                </div>
              )}
              {data.basics.location && (
                <div className="even-contact-item">
                  <strong>Location</strong>
                  <span>
                    {data.basics.location.city}, {data.basics.location.region}
                  </span>
                </div>
              )}
              {data.basics.url && (
                <div className="even-contact-item">
                  <strong>Website</strong>
                  <a href={data.basics.url}>{data.basics.url}</a>
                </div>
              )}
            </div>
          </section>

          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <section className="even-section">
              <h2>Skills</h2>
              {data.skills.map((skill, index) => (
                <div key={index} className="even-skill">
                  <h3>{skill.name}</h3>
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
            <section className="even-section">
              <h2>Languages</h2>
              <div className="even-languages">
                {data.languages.map((lang, index) => (
                  <div key={index} className="even-language">
                    <strong>{lang.language}</strong>
                    <span>{lang.fluency}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div className="even-right">
          {/* Work Experience */}
          {data.work && data.work.length > 0 && (
            <section className="even-section">
              <h2>Experience</h2>
              {data.work.map((job, index) => (
                <div key={index} className="even-job">
                  <div className="even-job-header">
                    <h3>{job.position}</h3>
                    <span className="even-date">
                      {formatDate(job.startDate)} - {formatDate(job.endDate)}
                    </span>
                  </div>
                  <div className="even-company">{job.name}</div>
                  {job.summary && (
                    <p className="even-job-summary">{job.summary}</p>
                  )}
                  {job.highlights && job.highlights.length > 0 && (
                    <ul className="even-highlights">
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
            <section className="even-section">
              <h2>Education</h2>
              {data.education.map((edu, index) => (
                <div key={index} className="even-education">
                  <div className="even-edu-header">
                    <h3>
                      {edu.studyType} in {edu.area}
                    </h3>
                    <span className="even-date">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </span>
                  </div>
                  <div className="even-institution">{edu.institution}</div>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default EvenTemplate;
