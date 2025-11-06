import React from "react";
import { links } from "../constants";

const Navbar = () => {

  return (
    <header>
      <nav>
        <img src="/logo.svg" alt="apple logo" />
        <ul>
          {links.map((link, index) => (
            <li key={index}>
              <a href="">{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex-center gap-3">
          <button>
            <img src="/search.svg" alt="search" />
          </button>
          <button>
            <img src="/cart.svg" alt="cart" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
