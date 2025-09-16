import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Typage : tableau d'URLs d'images
const images: string[] = [
  "/public/assets/original-dea02173cd4005ba5006ce6661cabeab.gif",
  "/public/assets/original-a71cf766d5e41c2381bee9370cb02df5.gif",
];

const HeroSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Passer à l'image suivante
  const nextSlide = (): void => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Passer à l'image précédente
  const prevSlide = (): void => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  // Auto-slide toutes les 6 secondes
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []); // Dépendance vide → exécuté une seule fois au montage

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Images avec transition */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      {/* Bouton précédent */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70"
        aria-label="Image précédente"
      >
        <FaChevronLeft size={20} />
      </button>

      {/* Bouton suivant */}
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70"
        aria-label="Image suivante"
      >
        <FaChevronRight size={20} />
      </button>
    </div>
  );
};

export default HeroSection;