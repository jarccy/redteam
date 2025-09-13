import { useState } from "react";

import "@vidstack/react/player/styles/default/theme.css";
import "@vidstack/react/player/styles/default/layouts/audio.css";
import "@vidstack/react/player/styles/default/layouts/video.css";
import { Play } from "lucide-react";
import { MediaPlayer, MediaProvider, Poster } from "@vidstack/react";
import {
  DefaultVideoLayout,
  defaultLayoutIcons,
} from "@vidstack/react/player/layouts/default";

import duck1 from "../assets/videos/duck/duck1.mp4";
import duck2 from "../assets/videos/duck/duck2.mp4";
import duck3 from "../assets/videos/duck/duck3.mp4";
import cake1 from "../assets/videos/cake/cake1.mp4";
import cake2 from "../assets/videos/cake/cake2.mp4";
import cake3 from "../assets/videos/cake/cake3.mp4";

interface VideoContent {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  category: string;
  url: string;
  recipe: number;
}

const VideoGallery = () => {
  const [selectedRecipe, setSelectedRecipe] = useState<number>(0);
  const [selectedVideo, setSelectedVideo] = useState<number>(1);

  const videos: VideoContent[] = [
    {
      id: 1,
      title: "Preparación de Ingredientes",
      description:
        "Aprende cómo seleccionar, lavar y cortar los ingredientes esenciales antes de comenzar la receta. Este paso garantiza sabor y seguridad en tu cocina.",
      thumbnail:
        "https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      url: duck1,
      duration: "3:24",
      category: "Proceso Inicial",
      recipe: 0,
    },
    {
      id: 2,
      title: "Técnicas de Cocción",
      description:
        "Descubre métodos como saltear, hervir y hornear para lograr texturas y sabores perfectos. Ideal para dominar el corazón de cualquier receta.",
      thumbnail:
        "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      url: duck2,
      duration: "5:12",
      category: "Proceso de Cocción",
      recipe: 0,
    },
    {
      id: 3,
      title: "Emplatado y Presentación",
      description:
        "Conoce cómo decorar y servir tus platos para impresionar visualmente. El toque final que transforma una comida en una experiencia.",
      thumbnail:
        "https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      url: duck3,
      duration: "4:18",
      category: "Proceso Final",
      recipe: 0,
    },
    {
      id: 4,
      title: "Preparación de Ingredientes",
      description:
        "Aprende cómo seleccionar, lavar y cortar los ingredientes esenciales antes de comenzar la receta. Este paso garantiza sabor y seguridad en tu cocina.",
      thumbnail:
        "https://images.pexels.com/photos/1359326/pexels-photo-1359326.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      url: cake1,
      duration: "2:45",
      category: "Proceso Inicial",
      recipe: 1,
    },
    {
      id: 5,
      title: "Técnicas de Cocción",
      description:
        "Descubre métodos como saltear, hervir y hornear para lograr texturas y sabores perfectos. Ideal para dominar el corazón de cualquier receta.",
      thumbnail:
        "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      url: cake2,
      duration: "6:33",
      category: "Proceso de Cocción",
      recipe: 1,
    },
    {
      id: 6,
      title: "Emplatado y Presentación",
      description:
        "Aprende cómo seleccionar, lavar y cortar los ingredientes esenciales antes de comenzar la receta. Este paso garantiza sabor y seguridad en tu cocina.",
      thumbnail:
        "https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      url: cake3,
      duration: "7:21",
      category: "Proceso Final",
      recipe: 1,
    },
  ];

  return (
    <section id="videos" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-7">
            Videos de Preparación
          </h2>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Explora nuestros videos de preparación para aprender a cocinar estas
            deliciosas recetas de comida peruanas.
          </p>

          <div className="flex justify-center mb-12 gap-4">
            <button
              onClick={() => {
                setSelectedRecipe(0);
                setSelectedVideo(1);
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
                setSelectedVideo(4);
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

        {/* Featured Video */}
        {/* <h3 className="text-3xl text-center font-bold mb-5">
          {videos.find((video) => video.id === selectedVideo)?.title}
        </h3>

        <div className="mb-12">
          <MediaPlayer
            src={videos.find((video) => video.id === selectedVideo)?.url}
            viewType="video"
            streamType="on-demand"
            logLevel="warn"
            crossOrigin
            playsInline
            title={videos.find((video) => video.id === selectedVideo)?.title}
            // poster="https://files.vidstack.io/sprite-fight/poster.webp"
          >
            <MediaProvider>
              <Poster className="vds-poster" />
            </MediaProvider>
            <DefaultVideoLayout
              thumbnails="https://files.vidstack.io/sprite-fight/thumbnails.vtt"
              icons={defaultLayoutIcons}
            />
          </MediaPlayer>
        </div> */}

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos
            .filter((video) => video.recipe === selectedRecipe)
            .map((video) => (
              <div
                key={video.id}
                className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <MediaPlayer
                    src={video.url}
                    viewType="video"
                    streamType="on-demand"
                    logLevel="warn"
                    crossOrigin
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  >
                    <MediaProvider>
                      <Poster className="vds-poster" />
                    </MediaProvider>
                    <DefaultVideoLayout
                      thumbnails="https://files.vidstack.io/sprite-fight/thumbnails.vtt"
                      icons={defaultLayoutIcons}
                    />
                  </MediaPlayer>
                </div>

                <div className="p-6">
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
                  <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                    {video.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Chefs del Equipo Rojo</span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
