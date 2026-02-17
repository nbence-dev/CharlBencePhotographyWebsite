import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header>
      <nav
        className="navbar bg-base-100 shadow-sm w-full flex-col sm:flex-row items-start sm:items-center gap-2"
        aria-label="Primary"
      >
        <div className="flex-1">
          <Link href="/" className="font-semibold text-xl">
            CB Photography
          </Link>
        </div>
        <div className="flex-none w-full sm:w-auto">
          <ul className="menu menu-vertical sm:menu-horizontal px-1 text-base sm:text-lg gap-1 sm:gap-0 [&>li>a]:hover:bg-transparent [&>li>a]:active:bg-transparent [&>li>a]:focus:bg-transparent [&>li>a]:active:text-[#D3D3D3]">
            <li>
              <Link href="/portfolio">Gallery</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
