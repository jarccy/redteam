import { useState } from "react";

// import duck1 from "../assets/photos/duck/duck1.jpg";
// import duck2 from "../assets/photos/duck/duck2.jpg";
// import duck3 from "../assets/photos/duck/duck3.jpg";
// import duck4 from "../assets/photos/duck/duck4.jpg";
// import duck5 from "../assets/photos/duck/duck5.jpg";
// import duck6 from "../assets/photos/duck/duck6.jpg";

// import cake1 from "../assets/photos/cake/cake1.jpg";
// import cake2 from "../assets/photos/cake/cake2.jpg";
// import cake3 from "../assets/photos/cake/cake3.jpg";
// import cake4 from "../assets/photos/cake/cake4.jpg";
// import cake5 from "../assets/photos/cake/cake5.jpg";
// import cake6 from "../assets/photos/cake/cake6.jpg";

import duck1 from "../assets/all/duck/step/step1.jpg";
import duck2 from "../assets/all/duck/step/step2.jpg";
import duck3 from "../assets/all/duck/step/step3.webp";
import cake1 from "../assets/all/ceviche/step/step1.jpg";
import cake2 from "../assets/all/ceviche/step/step2.webp";
import cake3 from "../assets/all/ceviche/step/step3.jpg";

interface PhotoContent {
  id: number;
  url: string;
  recipe: number;
}

const VideoGallery = () => {
  const [selectedRecipe, setSelectedRecipe] = useState<number>(0);

  const videos: PhotoContent[] = [
    {
      id: 1,
      url: duck1,
      recipe: 0,
    },
    {
      id: 2,
      url: duck2,
      recipe: 0,
    },
    {
      id: 3,
      url: duck3,
      recipe: 0,
    },
    // {
    //   id: 4,
    //   url: duck4,
    //   recipe: 0,
    // },
    // {
    //   id: 5,
    //   url: duck5,
    //   recipe: 0,
    // },
    // {
    //   id: 6,
    //   url: duck6,
    //   recipe: 0,
    // },
    {
      id: 7,
      url: cake1,
      recipe: 1,
    },
    {
      id: 8,
      url: cake2,
      recipe: 1,
    },
    {
      id: 9,
      url: cake3,
      recipe: 1,
    },
    // {
    //   id: 10,
    //   url: cake4,
    //   recipe: 1,
    // },
    // {
    //   id: 11,
    //   url: cake5,
    //   recipe: 1,
    // },
    // {
    //   id: 12,
    //   url: cake6,
    //   recipe: 1,
    // },
  ];

  return (
    <section id="photos" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-7">
            Fotos de Preparación
          </h2>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            A continuación encontrarás fotos de las preparaciones de nuestros
            platos.
          </p>

          <div className="flex justify-center mb-12 gap-4">
            <button
              onClick={() => {
                setSelectedRecipe(0);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedRecipe === 0
                  ? "bg-red-500 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 hover:bg-red-100 hover:text-red-600 shadow-md"
              }`}
            >
              Arroz con Pato
            </button>

            <button
              onClick={() => {
                setSelectedRecipe(1);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedRecipe === 1
                  ? "bg-red-500 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 hover:bg-red-100 hover:text-red-600 shadow-md"
              }`}
            >
              Tortitas de Choclo y Ceviche
            </button>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos
            .filter((video) => video.recipe === selectedRecipe)
            .map((video) => (
              <div
                key={video.id}
                className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group cursor-pointer"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={video.url}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* <div className="px-6 py-2">
                  <h3
                    className={
                      "text-lg font-bold mb-2 group-hover:text-red-400 transition-colors duration-300 " +
                      (video.id === selectedVideo
                        ? "text-red-400"
                        : "text-white")
                    }
                  >
                    {video.title}
                  </h3>
                </div> */}
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
