import './Certificates.css';
import { portfolioData } from '../../data/portfolio';

const Certificates = () => {
  const { certificates } = portfolioData;

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <h2 className="section-title reveal">Certifications</h2>
        <div className="certificates-grid reveal">
          {certificates.map((cert, index) => (
            <div key={index} className="certificate-card">
              <div className="certificate-icon">🏆</div>
              <div className="certificate-content">
                <h3 className="certificate-title">{cert.title}</h3>
                <p className="certificate-issuer">{cert.issuer}</p>
                <p className="certificate-date">{cert.date}</p>
                {cert.link && cert.link !== '#' && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="certificate-link">
                    View Credential
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
