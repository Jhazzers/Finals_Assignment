import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutHero from "../components/AboutHero";
import AboutBio from "../components/AboutBio";
import AboutSkills from "../components/AboutSkills";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="container">
        <AboutHero />
        <AboutBio />
        <AboutSkills />
      </main>
      <Footer />
    </>
  );
}