import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="container">
        <section className="card">
          <h1>404 Page Not Found</h1>
          <p>The page you are looking for does not exist.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}