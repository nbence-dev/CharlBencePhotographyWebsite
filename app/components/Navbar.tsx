"use client";

import Link from "next/link";
import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <nav
        className="navbar bg-[var(--off-white)] text-[var(--font-color)] shadow-sm w-full flex-col sm:flex-row items-start sm:items-center gap-2 fixed top-0 z-50"
        aria-label="Primary"
      >
        <div className="flex w-full items-center justify-between sm:flex-1 sm:justify-start">
          <div className="flex gap-2 items-center">
            <img
              src="/cb-logo.png"
              alt="CB Photography Logo"
              className="w-10 h-10"
            />
            <Link href="/" className="font-semibold text-xl">
              CB Photography
            </Link>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-square sm:hidden hover:bg-transparent active:bg-transparent focus:bg-transparent"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="sr-only">Open menu</span>
            <span className="relative h-5 w-6">
              <span
                className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform duration-300 ease-in-out ${
                  isOpen ? "translate-y-2 rotate-45" : ""
                }
                `}
              />
              <span
                className={`absolute left-0 top-2 h-0.5 w-6 bg-current transition-opacity duration-200 ease-in-out ${
                  isOpen ? "opacity-0" : "opacity-100"
                }
                `}
              />
              <span
                className={`absolute left-0 top-4 h-0.5 w-6 bg-current transition-transform duration-300 ease-in-out ${
                  isOpen ? "-translate-y-2 -rotate-45" : ""
                }
                `}
              />
            </span>
          </button>
        </div>
        <div
          className={`flex-none w-full sm:w-auto ${isOpen ? "block" : "hidden sm:block"}`}
        >
          <ul className="menu menu-vertical sm:menu-horizontal px-1 text-base sm:text-lg gap-1 sm:gap-0 [&>li>a]:hover:bg-transparent [&>li>a]:active:bg-transparent [&>li>a]:focus:bg-transparent [&>li>a]:active:text-[#D3D3D3] transition-colors [&>li>a]:hover:text-[#D3D3D3] transform duration-200 ease-in-out">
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
