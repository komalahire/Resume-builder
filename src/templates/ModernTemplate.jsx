import "./ModernTemplate.css";

function ModernTemplate({ data }) {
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
    <div className="modern-template">
      {/* Sidebar */}
      <aside className="modern-sidebar">
        <div className="modern-profile">
          <div className="profile-avatar">
            {data.basics.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <h1>{data.basics.name}</h1>
          <p className="title">{data.basics.label}</p>
        </div>

        {/* Contact */}
        <section className="sidebar-section">
          <h3>Contact</h3>
          <div className="contact-item">
            <strong>Email:</strong>
            <span>{data.basics.email}</span>
          </div>
          <div className="contact-item">
            <strong>Phone:</strong>
            <span>{data.basics.phone}</span>
          </div>
          {data.basics.location && (
            <div className="contact-item">
              <strong>Location:</strong>
              <span>
                {data.basics.location.city}, {data.basics.location.region}
              </span>
            </div>
          )}
        </section>

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <section className="sidebar-section">
            <h3>Skills</h3>
            {data.skills.map((skill, index) => (
              <div key={index} className="skill-group">
                <h4>{skill.name}</h4>
                <div className="skill-tags">
                  {skill.keywords.map((keyword, idx) => (
                    <span key={idx} className="skill-tag">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}
      </aside>

      {/* Main Content */}
      <main className="modern-main">
        {/* Summary */}
        {data.basics.summary && (
          <section className="modern-section">
            <h2>Professional Summary</h2>
            <p className="summary-text">{data.basics.summary}</p>
          </section>
        )}

        {/* Work Experience */}
        {data.work && data.work.length > 0 && (
          <section className="modern-section">
            <h2>Work Experience</h2>
            {data.work.map((job, index) => (
              <div key={index} className="modern-job">
                <div className="job-title-row">
                  <h3>{job.position}</h3>
                  <span className="job-date">
                    {formatDate(job.startDate)} - {formatDate(job.endDate)}
                  </span>
                </div>
                <p className="company-name">{job.name}</p>
                {job.summary && (
                  <p className="job-description">{job.summary}</p>
                )}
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
          <section className="modern-section">
            <h2>Education</h2>
            {data.education.map((edu, index) => (
              <div key={index} className="modern-education">
                <div className="edu-title-row">
                  <h3>
                    {edu.studyType} in {edu.area}
                  </h3>
                  <span className="edu-date">
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </span>
                </div>
                <p className="institution">{edu.institution}</p>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default ModernTemplate;
