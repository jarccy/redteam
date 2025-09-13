import React, { useState } from "react";
import { Leaf, Droplets, Thermometer } from "lucide-react";

interface Ingredient {
  id: number;
  name: string;
  description: string;
  image: string;
  origin: string;
  season: string;
  nutritionalBenefits: string[];
  cookingTips: string[];
  pairsWith: string[];
}

const IngredientSpotlight = () => {
  const [selectedIngredient, setSelectedIngredient] = useState(0);

  const ingredients: Ingredient[] = [
    {
      id: 1,
      name: "Black Truffle",
      description:
        "The diamond of the kitchen, black truffles add an earthy, luxurious flavor that transforms any dish into a gourmet experience.",
      image:
        "https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      origin: "Périgord, France",
      season: "November - March",
      nutritionalBenefits: [
        "Rich in antioxidants",
        "High in protein",
        "Contains essential minerals",
        "Low in calories",
      ],
      cookingTips: [
        "Shave thinly over warm dishes",
        "Add at the end of cooking",
        "Store in rice to preserve freshness",
        "Use a truffle shaver for best results",
      ],
      pairsWith: ["Risotto", "Pasta", "Eggs", "Cheese", "Potatoes"],
    },
    {
      id: 2,
      name: "Heirloom Tomatoes",
      description:
        "Vibrant, flavorful tomatoes with unique colors and shapes, each variety offering its own distinct taste profile and visual appeal.",
      image:
        "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      origin: "Mediterranean Region",
      season: "June - September",
      nutritionalBenefits: [
        "High in lycopene",
        "Rich in vitamin C",
        "Contains folate",
        "Good source of potassium",
      ],
      cookingTips: [
        "Use at room temperature",
        "Salt before serving",
        "Pair with fresh herbs",
        "Drizzle with quality olive oil",
      ],
      pairsWith: [
        "Mozzarella",
        "Basil",
        "Olive Oil",
        "Balsamic Vinegar",
        "Fresh Herbs",
      ],
    },
    {
      id: 3,
      name: "Wild Mushrooms",
      description:
        "A medley of forest mushrooms including porcini, chanterelles, and morels, each bringing unique textures and earthy flavors.",
      image:
        "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      origin: "European Forests",
      season: "September - November",
      nutritionalBenefits: [
        "High in vitamin D",
        "Rich in selenium",
        "Contains B vitamins",
        "Good source of fiber",
      ],
      cookingTips: [
        "Clean gently with damp cloth",
        "Sauté over high heat",
        "Don't overcrowd the pan",
        "Season at the end",
      ],
      pairsWith: ["Risotto", "Pasta", "Cream Sauces", "Herbs", "Wine"],
    },
    {
      id: 4,
      name: "Fresh Herbs",
      description:
        "Garden-fresh herbs including basil, thyme, rosemary, and parsley that add aromatic complexity and vibrant color to dishes.",
      image:
        "https://images.pexels.com/photos/1359326/pexels-photo-1359326.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      origin: "Mediterranean Gardens",
      season: "Year-round",
      nutritionalBenefits: [
        "Rich in antioxidants",
        "Anti-inflammatory properties",
        "Contains vitamins A & K",
        "Natural detoxifiers",
      ],
      cookingTips: [
        "Add delicate herbs at the end",
        "Bruise leaves to release oils",
        "Store in water like flowers",
        "Freeze in olive oil for preservation",
      ],
      pairsWith: ["Tomatoes", "Cheese", "Olive Oil", "Garlic", "Citrus"],
    },
  ];

  return (
    <section id="ingredients" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Ingredient Spotlight
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the premium ingredients that make our dishes extraordinary.
            Each ingredient is carefully selected for its quality, flavor, and
            nutritional value.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Ingredient Selector */}
          <div className="space-y-4">
            {ingredients.map((ingredient, index) => (
              <button
                key={ingredient.id}
                onClick={() => setSelectedIngredient(index)}
                className={`w-full text-left p-6 rounded-2xl transition-all duration-300 ${
                  selectedIngredient === index
                    ? "bg-red-500 text-white shadow-xl transform scale-105"
                    : "bg-gray-50 hover:bg-gray-100 text-gray-900"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <img
                      src={ingredient.image}
                      alt={ingredient.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      {ingredient.name}
                    </h3>
                    <p
                      className={`text-sm ${
                        selectedIngredient === index
                          ? "text-red-100"
                          : "text-gray-600"
                      }`}
                    >
                      {ingredient.origin} • {ingredient.season}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Ingredient Details */}
          <div className="bg-gray-50 rounded-3xl p-8">
            <div className="mb-8">
              <img
                src={ingredients[selectedIngredient].image}
                alt={ingredients[selectedIngredient].name}
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              {ingredients[selectedIngredient].name}
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              {ingredients[selectedIngredient].description}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-4 rounded-xl">
                <div className="flex items-center space-x-2 mb-3">
                  <Leaf className="h-5 w-5 text-green-500" />
                  <h4 className="font-semibold text-gray-900">
                    Nutritional Benefits
                  </h4>
                </div>
                <ul className="space-y-1">
                  {ingredients[selectedIngredient].nutritionalBenefits.map(
                    (benefit, index) => (
                      <li key={index} className="text-sm text-gray-600">
                        • {benefit}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="bg-white p-4 rounded-xl">
                <div className="flex items-center space-x-2 mb-3">
                  <Thermometer className="h-5 w-5 text-red-500" />
                  <h4 className="font-semibold text-gray-900">Cooking Tips</h4>
                </div>
                <ul className="space-y-1">
                  {ingredients[selectedIngredient].cookingTips.map(
                    (tip, index) => (
                      <li key={index} className="text-sm text-gray-600">
                        • {tip}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl">
              <div className="flex items-center space-x-2 mb-3">
                <Droplets className="h-5 w-5 text-blue-500" />
                <h4 className="font-semibold text-gray-900">Pairs Well With</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {ingredients[selectedIngredient].pairsWith.map(
                  (pairing, index) => (
                    <span
                      key={index}
                      className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {pairing}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IngredientSpotlight;
