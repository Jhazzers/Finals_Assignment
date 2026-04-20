import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeHero from "../components/HomeHero";
import HomeIntro from "../components/HomeIntro";
import HomeHighlights from "../components/HomeHighlights";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="container">
        <HomeHero />
        <HomeIntro />
        <HomeHighlights />
      </main>
      <Footer />
    </>
  );
}