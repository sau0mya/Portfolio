import './Activity.css';
import { portfolioData } from '../../data/portfolio';

const Activity = () => {
  const { activity } = portfolioData;

  return (
    <section id="activity" className="activity-section">
      <div className="container">
        <h2 className="section-title reveal">Coding Activity</h2>
        <div className="activity-grid reveal">
          {activity.map((stat, index) => (
            <a 
              key={index} 
              href={stat.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="activity-card"
            >
              <div className="activity-header">
                <h3>{stat.platform}</h3>
                <span className="activity-icon">↗</span>
              </div>
              <div className="activity-stats">
                <div className="stat">
                  <span className="stat-label">Problems Solved</span>
                  <span className="stat-value">{stat.problemsSolved}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Rating</span>
                  <span className="stat-value">{stat.rating}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activity;
