import React from "react";

import Navbar    from "./components/Navbar";
import Hero      from "./sections/Hero";
import About     from "./sections/About";
import Rooms     from "./sections/Rooms";
import Dining    from "./sections/Dining";
import Amenities from "./sections/Amenities";
import Events    from "./sections/Events";
import Gallery   from "./sections/Gallery";
import Contact   from "./sections/Contact";

const App: React.FC = () => {
  return (
    <div style={{ background: "var(--color-canvas)" }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Dining />
        <Amenities />
        <Events />
        <Gallery />
        <Contact />
      </main>
    </div>
  );
};

export default App;