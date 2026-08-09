import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Villas from "@/components/Villas";
import About from "@/components/About";
import Areas from "@/components/Areas";
import Stays from "@/components/Stays";
import Enquiry from "@/components/Enquiry";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Villas />
        <About />
        <Areas />
        <Stays />
        <Enquiry />
      </main>
      <Contact />
      <Footer />
    </>
  );
}
