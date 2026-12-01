import Header from "../../components/Header";
import Introduction from "./Introduction";
import About from "./About";
import Experiences from "./Experiences";
import WhyChooseMe from "./WhyChooseMe";
import Project from "./Project";
import Reviews from "./Reviews";
import Courses from "./Courses";
import FAQ from "./FAQ";
import Contact from "./Contact";
import Footer from "./Footer";
import { useSelector } from "react-redux";
import BackgroundMotion from "../../components/BackgroundMotion";
import PortfolioAssistant from "../../components/PortfolioAssistant";

function Home() {
  const { portfolioData } = useSelector((state) => state.root);

  return (
    <div className="relative isolate min-h-screen bg-primary">
      <BackgroundMotion />
      <Header />
      { portfolioData && (
        <div className="relative z-10 max-w-[1350px] mx-auto sm:px-14 px-5">
          <Introduction />
          <About />
          <Experiences />
          <WhyChooseMe />
          <Project />
          <Reviews />
          <Courses />
          <FAQ />
          <Contact />
          <Footer />
        </div>
      )}
      {portfolioData && <PortfolioAssistant />}
    </div>
  );
}

export default Home;
