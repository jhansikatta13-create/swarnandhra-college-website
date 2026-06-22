import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Courses from "./components/Courses";
import Contact from "./components/Contact";
import Placements from "./components/Placements";
import Footer from "./components/Footer";
import AdmissionForm from "./components/AdmissionForm";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Courses />
      <Contact />
      <Placements/>
      <AdmissionForm />
      <Footer />
    </>
  );
}

export default App;