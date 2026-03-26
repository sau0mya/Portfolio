import './Education.css';
import { portfolioData } from '../../data/portfolio';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="section-title reveal">Education</h2>
        <div className="timeline reveal">
          {education.map((edu, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="degree">{edu.degree}</h3>
                  <div className="duration-grade">
                    <span className="duration">{edu.duration}</span>
                    {edu.grade && <span className="grade"> | {edu.grade}</span>}
                  </div>
                </div>
                <h4 className="institution">{edu.institution}</h4>
                <div className="coursework">
                  <strong>Relevant Coursework: </strong>
                  {edu.coursework.join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
