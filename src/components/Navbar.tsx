"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Architecture", "#architecture"],
  ["Projects", "#projects"],
  ["AI Engineering", "#ai"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <nav className="nav-container" aria-label="Main navigation">
        <a className="nav-logo" href="#home" onClick={() => setOpen(false)}>
          HK<span>.</span>
        </a>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <div className={`nav-links ${open ? "active" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}
