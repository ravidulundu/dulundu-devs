import React from 'react';
import { About, Contact, Experience, Hero, Projects, Skills } from '../sections';

export function Home(): React.ReactElement {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
