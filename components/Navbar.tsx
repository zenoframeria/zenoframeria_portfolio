"use client";
import { useState } from "react";
    
export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="navbar">
            <div className="nav-inner">
                <a href="/" className="logo">FRAMERIA</a>

                <nav className="nav-links">
                    <a href="/">Home</a>
                    <a href="/#about">About</a>
                    <a href="/projects">Projects</a>
                    <a href="/#contact">Contact</a>
                </nav>

                <button className={`menu-button ${isMenuOpen ? "is-open" : ""}`} onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu" aria-expanded={isMenuOpen}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
            
            <nav className={`mobile-nav-links ${isMenuOpen ? "open" : ""}`}>
                <a href="/" onClick={() => setIsMenuOpen(false)}>Home</a>
                <a href="/#about" onClick={() => setIsMenuOpen(false)}>About</a>
                <a href="/projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
                <a href="/#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </nav>
        </header>
    );
}   