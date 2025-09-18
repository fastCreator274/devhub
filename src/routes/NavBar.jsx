// import { Link } from "react-router";
import { Link } from "react-scroll";

const NavBar = ()=>{
    return(
         

       <aside className=" shadow-lg p-6 flex flex-col items-center bg-gray-100 ">
      <img
        src="./src/assets/elon.png"
        alt="profile"
        className="w-32 h-32 rounded-full object-cover"
      />
      <h1 className="mt-4 text-2xl font-bold">Wilson Wisdom</h1>
      <p className="text-sm text-blue-500">UI/UX DESIGNER IN NIGERIA</p>

      <nav className="mt-6 space-y-3 text-gray-600">
        <Link to="home" smooth={true} duration={500} className="hover:text-blue-500 block cursor-pointer">HOME</Link>
        <Link to="about" smooth={true} duration={500} className="hover:text-blue-500 block cursor-pointer" >ABOUT</Link>
        <Link to="services" smooth={true} duration={500}  className="hover:text-blue-500 block cursor-pointer">SERVICES</Link>
        <Link to="skills" smooth={true} duration={500} className="hover:text-blue-500 block cursor-pointer">SKILLS</Link>
        <Link to="education" smooth={true} duration={500} className="hover:text-blue-500 block cursor-pointer">EDUCATION</Link>
        <a href="#" className="hover:text-blue-500 block">EXPERIENCE</a>
        <a href="#" className="hover:text-blue-500 block">WORK</a>
        <a href="#" className="hover:text-blue-500 block">BLOG</a>
        <a href="#" className="hover:text-blue-500 block">CONTACT</a>
        
      </nav>
    </aside>
    );
}

export default NavBar;