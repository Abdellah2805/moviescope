import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page-container">
      <h2>À propos de MovieScope</h2>
      <p>
        MovieScope est une plateforme fictive conçue pour la découverte de films.
        Cette application a été créée pour démontrer l'utilisation de **React** et de **React Router**.
      </p>
      <p>
        Les données des films sont fournies par l'API publique de YTS.
      </p>
    </div>
  );
};

export default About;