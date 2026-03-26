import './About.css';
import { portfolioData } from '../../data/portfolio';
import profileImg from '../../assets/profile.jpg';

const About = () => {
  const { title, description, interests, goals, resumeLink } = portfolioData.about;

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title reveal">{title}</h2>
        <div className="about-grid reveal">
          <div className="about-image-wrapper">
            <div className="about-image-container">
              <img src={profileImg} alt="Saumya Katiyar" className="about-profile-img" />
            </div>
          </div>
          <div className="about-content">
            <p className="about-description">{description}</p>
            
            <div className="about-interests">
              <h3>Interests</h3>
              <ul className="interest-list">
                {interests.map((interest, index) => (
                  <li key={index} className="interest-item">{interest}</li>
                ))}
              </ul>
            </div>
            
            <div className="about-goals">
              <h3>Goals</h3>
              <p>{goals}</p>
            </div>

            {resumeLink && (
              <div className="about-resume" style={{ marginTop: '2rem' }}>
                <a href={resumeLink} className="btn primary-btn" download="Saumya_Katiyar_Resume.pdf">
                  Download Resume
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
