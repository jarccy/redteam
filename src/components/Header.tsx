import { useState, useEffect } from "react";
import { Menu, X, ChefHat } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ChefHat
              className={`h-8 w-8 transition-colors duration-300 ${
                isScrolled ? "text-red-500" : "text-white"
              }`}
            />
            <span
              className={`text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? "text-red-500" : "text-white"
              }`}
            >
              ROJO
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { title: "Presentación", value: "hero" },
              { title: "Recetas", value: "recipes" },
              { title: "Fotos", value: "photos" },
              { title: "Videos", value: "videos" },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => scrollToSection(item.value)}
                className={`font-medium transition-colors duration-300 hover:text-red-500 ${
                  isScrolled ? "text-gray-700" : "text-white"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden transition-colors duration-300 ${
              isScrolled ? "text-gray-900" : "text-white"
            }`}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4 bg-white rounded-lg p-4 shadow-lg">
              {[
                { title: "Presentación", value: "hero" },
                { title: "Recetas", value: "recipes" },
                { title: "Fotos", value: "photos" },
                { title: "Videos", value: "videos" },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => scrollToSection(item.value)}
                  className="text-gray-700 font-medium hover:text-red-500 transition-colors duration-300 text-left"
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
