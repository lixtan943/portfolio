// src/pages/home.js
import React from 'react';
import Navigation from '../components/navigation';
import Main from '../components/main';
import Intro from '../components/intro';
import Experience from '../components/experience';
import Projects from '../components/projects';
import Contact from '../components/contact';

const divider = (
  <div className="h-px bg-gradient-to-r from-transparent via-amber-glow/20 to-transparent" />
);

const Home = () => {
  return (
    <div className="min-h-screen bg-void">
      <Navigation />
      <Main />
      {divider}
      <Intro />
      {divider}
      <Experience />
      {divider}
      <Projects />
      {divider}
      <Contact />
    </div>
  );
};

export default Home;