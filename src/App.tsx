import Header from "./components/Header";
import Hero from "./components/Hero";
// import FoodGallery from "./components/FoodGallery";
// import IngredientSpotlight from "./components/IngredientSpotlight";
import RecipeShowcase from "./components/RecipeShowcase";
import VideoGallery from "./components/VideoGallery";
import PhotoGallery from "./components/PhotoGallery";
// import About from "./components/About";
// import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <RecipeShowcase />
      <PhotoGallery />
      <VideoGallery />
      {/* <FoodGallery /> */}
      {/* <IngredientSpotlight /> */}
      {/* <About /> */}
      {/* <Contact /> */}
    </div>
  );
}

export default App;
