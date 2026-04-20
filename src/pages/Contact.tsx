import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactHero from "../components/ContactHero";
import ContactInfo from "../components/ContactInfo";
import ContactFormBox from "../components/ContactFormBox";

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="container">
        <ContactHero />
        <ContactInfo />
        <ContactFormBox />
      </main>
      <Footer />
    </>
  );
}