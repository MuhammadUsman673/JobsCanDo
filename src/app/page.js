import HeroSection from "../../components/HeroSection";
import JobProcessCards from "../../components/HowItWorksSection";
import ServiceSearchBar from "../../components/ServiceSearchBar";
import ServiceCategories from "../../components/ServiceCategories";
import TopCategories from "../../components/TopCategories";
import AppDownloadCTA from "../../components/AppDownloadCTA";
import Footer from "../../components/Footer";
export default function Home() {
  return (
    <>
      <HeroSection />
      <JobProcessCards/>
      <ServiceSearchBar/>
       <ServiceCategories/>
        <TopCategories />
         <AppDownloadCTA />
          <Footer />
          

    </>
  );
}
