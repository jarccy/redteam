import { ArrowDown, ChefHat, Utensils } from "lucide-react";
import rice from "../assets/all/riceduck.webp";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video/Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${rice})`,
          // "url(https://images.pexels.com/photos/7363758/pexels-photo-7363758.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)",
          // "url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
          Feria
          <span className="block text-red-400">Gastronomica</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 leading-relaxed text-gray-200 max-w-3xl mx-auto">
          Explora el arte de cada plato con imágenes cautivadoras, descripciones
          minuciosas de sus ingredientes y videos que revelan cada paso de su
          preparación.
        </p>

        <div
          className="flex justify-center mb-6  select-none cursor-pointer"
          onClick={() => scrollToSection("recipes")}
        >
          <div className="flex items-center space-x-4 bg-red-600 rounded-full px-6 py-3 hover:bg-red-600/70 group">
            <ChefHat className="h-6 w-6 text-white" />
            <span className="text-xl md:text-2xl font-medium">
              Arroz con Pato
            </span>
            <Utensils className="h-6 w-6 text-white" />
          </div>
        </div>

        <div
          className="flex justify-center mb-6 select-none cursor-pointer"
          onClick={() => scrollToSection("recipes")}
        >
          <div className="flex items-center space-x-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-6 py-3 hover:bg-red-600 group">
            <ChefHat className="h-6 w-6 group-hover:text-white text-red-400" />
            <span className="text-xl md:text-2xl font-medium">
              Tortitas de Choclo y Ceviche
            </span>
            <Utensils className="h-6 w-6 group-hover:text-white text-red-400" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection("recipes")}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
      >
        <ArrowDown className="h-8 w-8" />
      </button>
    </section>
  );
};

export default Hero;
