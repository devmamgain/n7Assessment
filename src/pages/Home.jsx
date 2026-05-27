import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Solutions from "../components/Solutions";
import CloudBanking from "../components/CloudBanking";
import Marquee from "../components/Marquee";
import DigitalBanking from "../components/DigitalBanking";
import Insights from "../components/Insights";
import CaseStudies from "../components/CaseStudies";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <main
            className="min-h-screen text-white"
            style={{ background: "var(--bg-deep)" }}
        >
            <Nav />
            <Hero />
            <Solutions />
            <CloudBanking />
            <CTA />

            <Marquee />
            <DigitalBanking />
            <Insights />
            <CaseStudies />
            <CTA />
            <Footer />
        </main>
    );
}