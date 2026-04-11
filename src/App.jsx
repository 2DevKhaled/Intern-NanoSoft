import Hero from "./sections/Hero";
import Features from "./sections/Features";
import Stats from "./sections/Stats";
import Blogs from "./Blogs";
import Works from "./sections/Works";

function App() {
  return (
    <div className="bg-black">
      <Hero />
      <Features />
      <Blogs/>
      <Stats />
      <Works/>
    </div>
  );
}

export default App;