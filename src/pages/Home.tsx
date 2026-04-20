import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeHero from "../components/HomeHero";
import HomeIntro from "../components/HomeIntro";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="container">
        <HomeHero />
        <HomeIntro />
      </main>
      <Footer />
    </>
  );
}