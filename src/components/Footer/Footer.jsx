import './Footer.css';
import { portfolioData } from '../../data/portfolio';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { name } = portfolioData.hero;

  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="copyright">
          © {currentYear} {name}. All rights reserved.
        </p>
        <p className="credit">
          Designed & Built with <span className="heart">♥</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
