import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import Numbers from "@/components/home/Numbers";
import Pillars from "@/components/home/Pillars";
import LifeAtKtp from "@/components/home/LifeAtKtp";
import WhyWeLoveKTP from "@/components/home/WhyWeLoveKTP";
import WhereWeWork from "@/components/home/WhereWeWork";
import RushCta from "@/components/home/RushCta";

export default function Home() {
    return (
        <>
            <Hero />
            <AboutSection />
            <Numbers />
            <Pillars />
            <LifeAtKtp />
            <WhyWeLoveKTP />
            <WhereWeWork />
            <RushCta />
        </>
    );
}
