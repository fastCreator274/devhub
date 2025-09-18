import { BrowserRouter, Routes, Route } from "react-router";
import Index from "./Index";
import TodoApp from "./TodoApp";
import NavBar from "./NavBar";
import About from "./About";
import Services from "./Services";
import Skills from "./Skills";
import Education from "./Education";
import LoginForm from "./Form";

const AppRouter = () => {
  return (
    <main>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="navbar" element={<NavBar />} /> 
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/todo" element={<TodoApp />} />
          <Route path="/skills" element={<Skills/>}/>
          <Route path="education" element={<Education/>}/>
          <Route path="/loginForm" element={<LoginForm/>}/>
        </Routes>
      </BrowserRouter>
    </main>
  );
};

export default AppRouter;
