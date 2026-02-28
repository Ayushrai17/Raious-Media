import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
    return (
        <main className="bg-[#0b0e14] min-h-screen text-white selection:bg-yellow-500/30">
            <Navbar />
            <Hero />
            <Services />
            <Portfolio />
            <Process />
            <CTA />
            <Footer />
        </main>
    );
}

export default App;
