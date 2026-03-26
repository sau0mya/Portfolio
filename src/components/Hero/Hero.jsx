import { useState, useEffect } from 'react';
import './Hero.css';
import { portfolioData } from '../../data/portfolio';

const Hero = () => {
  const { name, tagline, description, resumeLink, contactLink } = portfolioData.hero;
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < tagline.length) {
        setTypedText(tagline.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);
    return () => clearInterval(typingInterval);
  }, [tagline]);

  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="greeting">Hi, my name is</p>
          <h1 className="name">{name}</h1>
          <h2 className="tagline">
            {typedText}
            <span className="cursor">|</span>
          </h2>
          <p className="description">{description}</p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href={contactLink} className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="blob-shape"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
