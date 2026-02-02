// import logo from '../assets/LOGO.png';

// function Nav() {
//   return (
//     <>
//       <nav
//         className="
        
//         w-full
//         h-24
//         flex
//         justify-between
//         items-center
//         p-10
//         fixed
//         "
//       >
//         <div>
//           <img src={logo} alt="LOGO" className="" />
//         </div>

//         <div>
//           <ul className="flex gap-5">
//             <li className="text-white">---</li>
//             <li className="text-white">-----</li>
//             <li className="text-white">-----</li>
//           </ul>
//         </div>
//       </nav>
//     </>
//   );
// }

// export default Nav;





import { useEffect, useState } from "react";
import logo from "../assets/LOGO.png";
import Hamburger from "./Hamburger";

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
      fixed top-0 left-0 w-full z-50
      transition-all duration-300
      ${
        scrolled
          ? "bg-black/40 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }
      `}
    >
      <div className="max-w-7xl mx-auto h-24 px-6 flex items-center justify-between">
        
        {/* Logo */}
        <img src={logo} alt="Logo" className="h-10" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li className="cursor-pointer hover:text-green-400">Home</li>
          <li className="cursor-pointer hover:text-green-400">Features</li>
          <li className="cursor-pointer hover:text-green-400">Pricing</li>
          <li className="cursor-pointer hover:text-green-400">Contact</li>
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <Hamburger open={open} setOpen={setOpen} />
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/80 backdrop-blur-md text-white">
          <ul className="flex flex-col items-center gap-6 py-6">
            <li>Home</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Contact</li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Nav;
