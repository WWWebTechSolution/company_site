"use client"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLogoHovered, setIsLogoHovered] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D15]/90 backdrop-blur-md border-b border-[#00F0FF]/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* WTS - показывается по умолчанию */}
          <a href="/">
            <div
              className="text-xl md:text-2xl font-bold font-mono cursor-pointer relative h-8 flex items-center"
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
            >
              {/* WTS - показывается по умолчанию */}
              <div
                className={`absolute transition-all duration-500 ease-in-out ${
                  isLogoHovered ? "opacity-0 transform scale-75" : "opacity-100 transform scale-100"
                }`}
              >
                <span className="text-[#00F0FF]">W</span>
                <span className="text-[#00F0FF]">T</span>
                <span className="text-[#A020F0]">S</span>
              </div>

              {/* WebTechSolution - показывается при наведении */}
              <div
                className={`absolute whitespace-nowrap transition-all duration-500 ease-in-out ${
                  isLogoHovered ? "opacity-100 transform scale-100" : "opacity-0 transform scale-75"
                }`}
              >
                <span className="text-[#00F0FF]">WebTech</span>
                <span className="text-[#A020F0]">Solution</span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/services" className="text-white hover:text-[#00F0FF] transition-colors duration-300">
              Услуги
            </a>
            <a href="/cases" className="text-white hover:text-[#00F0FF] transition-colors duration-300">
              Кейсы
            </a>
            <a href="/about" className="text-white hover:text-[#00F0FF] transition-colors duration-300">
              О нас
            </a>
            <a href="/contacts" className="text-white hover:text-[#00F0FF] transition-colors duration-300">
              Контакты
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-[#00F0FF]/20">
            <div className="flex flex-col space-y-4 pt-4">
              <a href="/services" className="text-white hover:text-[#00F0FF] transition-colors duration-300">
                Услуги
              </a>
              <a href="/cases" className="text-white hover:text-[#00F0FF] transition-colors duration-300">
                Кейсы
              </a>
              <a href="/about" className="text-white hover:text-[#00F0FF] transition-colors duration-300">
                О нас
              </a>
              <a href="/contacts" className="text-white hover:text-[#00F0FF] transition-colors duration-300">
                Контакты
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
