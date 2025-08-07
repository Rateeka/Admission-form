// import React from "react";
// import { MdShoppingCartCheckout } from "react-icons/md";

// const Header = () => {
//   return (
//     <header className="bg-white text-black text-xl">
//       <nav className="max-w-screen-xl mx-auto px-4 flex items-center justify-between h-16">
//         {/* Logo */}
//         <div className="font-bold text-2xl">Smart Canteen</div>

//         {/* Navigation Links */}
//         <ul className="flex gap-6 items-center">
//           <li><a href="#" className="hover:text-amber-300">Home</a></li>
//           <li><a href="#" className="hover:text-amber-300">Menu</a></li>
//           <li><a href="#" className="hover:text-amber-300">Services</a></li>
//           <li><a href="#" className="hover:text-amber-300">About</a></li>
//           <li><a href="#" className="hover:text-amber-300">Contact</a></li>
//           <li className="flex items-center gap-1 hover:text-amber-300">
//             <MdShoppingCartCheckout className="text-2xl" />
//             <a href="#">Cart</a>
//           </li>
//           <li><a href="#" className="hover:text-amber-300">Login</a></li>
//           <li><a href="#" className="hover:text-amber-300">SignUp</a></li>
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Header;

import React from "react";
import { MdShoppingCartCheckout } from "react-icons/md";

const Header = () => {
  return (
    <nav className="bg-amber-950 text-white">
      <div className="max-w-screen-xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="font-bold text-2xl">Smart Canteen</div>
        <ul className="flex items-center gap-6 text-lg">
          <li>
            <a href="#" className="hover:bg-zinc-900 px-2 py-1 rounded">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:bg-zinc-900 px-2 py-1 rounded">
              Menu
            </a>
          </li>
          <li>
            <a href="#" className="hover:bg-zinc-900 px-2 py-1 rounded">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="hover:bg-zinc-900 px-2 py-1 rounded">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:bg-zinc-900 px-2 py-1 rounded">
              Contact
            </a>
          </li>
          <li className="flex items-center gap-1 hover:bg-zinc-900 px-2 py-1 rounded">
            <MdShoppingCartCheckout className="text-2xl" />
            <a href="#">Cart</a>
          </li>
          <li>
            <a href="#" className="hover:bg-zinc-900 px-2 py-1 rounded">
              Login
            </a>
          </li>
          <li>
            <a href="#" className="hover:bg-zinc-900 px-2 py-1 rounded">
              SignUp
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
