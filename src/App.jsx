// App.jsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Process from "./components/Process";
import Technologies from "./components/Technologies";
import Testimonials from "./components/Testimonials";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="fixed inset-0 -z-10 bg-linear-to-br from-slate-900 via-slate-950 to-indigo-900" />
      <div className="fixed inset-y-0 right-0 -z-10 w-64 bg-linear-to-b from-indigo-500/10 to-transparent blur-3xl" />
      <Navbar />
      <main className="relative">
        <Hero />
        <Services />
        <About />
        <Process />
        <Technologies />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

export default Home;