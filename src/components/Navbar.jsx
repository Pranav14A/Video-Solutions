import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-dark/80 backdrop-blur-md py-4 px-8 flex justify-between items-center z-50 border-b border-burn/20">
      <h1 className="text-burn font-poppins text-2xl font-bold">PRANAV</h1>
      <div className="hidden md:flex gap-8 text-white">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <Menu className="md:hidden text-white" />
    </nav>
  );
}
