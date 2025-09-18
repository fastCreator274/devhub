import { Form, Link } from "react-router";
import NavBar from "./NavBar";
import HeroSection from "./HeroSection";
import About from "./About";
import Services from "./Services";
import Skills from "./Skills";
import Education from "./Education";
import { useEffect } from "react";

const Index = () => {
   useEffect(()=>{
      document.title = "wilson's Profile"
   },[]);

   
  return (
    <main className=" flex relative ">
      <nav className="fixed left-10 top-0 hidden md:block ">
        <NavBar />
      </nav>
      <article className="  absolute right-0 w-full  md:w-[80%]">
          <HeroSection />
          <About /> 
          <Services />
          <Skills/>
          <Education/>
         
      </article>
    </main>
  );
};

export default Index;
