import React, { useState } from "react";
import { Eye, Clock, Users, ChefHat } from "lucide-react";

interface FoodItem {
  id: number;
  name: string;
  description: string;
  image: string;
  ingredients: string[];
  prepTime: string;
  servings: number;
  difficulty: string;
  category: string;
}

const FoodGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const categories = [
    { id: "all", name: "All Dishes" },
    { id: "appetizers", name: "Appetizers" },
    { id: "mains", name: "Main Courses" },
    { id: "desserts", name: "Desserts" },
    { id: "beverages", name: "Beverages" },
  ];

  const foodItems: FoodItem[] = [
    {
      id: 1,
      name: "Truffle Mushroom Risotto",
      description:
        "Creamy Arborio rice with wild mushrooms and black truffle shavings",
      image:
        "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      ingredients: [
        "Arborio Rice",
        "Black Truffle",
        "Porcini Mushrooms",
        "Parmesan Cheese",
        "White Wine",
        "Vegetable Stock",
        "Shallots",
        "Fresh Thyme",
        "Butter",
        "Olive Oil",
      ],
      prepTime: "45 min",
      servings: 4,
      difficulty: "Medium",
      category: "mains",
    },
    {
      id: 2,
      name: "Seared Scallops",
      description: "Pan-seared scallops with cauliflower purée and pancetta",
      image:
        "https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      ingredients: [
        "Sea Scallops",
        "Cauliflower",
        "Pancetta",
        "Heavy Cream",
        "Butter",
        "Microgreens",
        "Lemon",
        "White Pepper",
        "Sea Salt",
      ],
      prepTime: "25 min",
      servings: 2,
      difficulty: "Hard",
      category: "appetizers",
    },
    {
      id: 3,
      name: "Chocolate Lava Cake",
      description:
        "Warm chocolate cake with molten center and vanilla ice cream",
      image:
        "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      ingredients: [
        "Dark Chocolate",
        "Butter",
        "Eggs",
        "Sugar",
        "Flour",
        "Vanilla Extract",
        "Heavy Cream",
        "Cocoa Powder",
        "Powdered Sugar",
      ],
      prepTime: "35 min",
      servings: 6,
      difficulty: "Medium",
      category: "desserts",
    },
    {
      id: 4,
      name: "Beef Tenderloin",
      description: "Herb-crusted beef tenderloin with roasted vegetables",
      image:
        "https://images.pexels.com/photos/361184/asparagus-steak-veal-chop-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      ingredients: [
        "Beef Tenderloin",
        "Fresh Rosemary",
        "Garlic",
        "Asparagus",
        "Baby Potatoes",
        "Red Wine",
        "Butter",
        "Olive Oil",
        "Black Pepper",
        "Sea Salt",
      ],
      prepTime: "60 min",
      servings: 4,
      difficulty: "Hard",
      category: "mains",
    },
    {
      id: 5,
      name: "Caprese Salad",
      description: "Fresh mozzarella, tomatoes, and basil with balsamic glaze",
      image:
        "https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      ingredients: [
        "Fresh Mozzarella",
        "Heirloom Tomatoes",
        "Fresh Basil",
        "Extra Virgin Olive Oil",
        "Balsamic Vinegar",
        "Sea Salt",
        "Black Pepper",
      ],
      prepTime: "15 min",
      servings: 4,
      difficulty: "Easy",
      category: "appetizers",
    },
    {
      id: 6,
      name: "Artisan Coffee",
      description: "Single-origin coffee beans with perfect extraction",
      image:
        "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      ingredients: [
        "Single-Origin Coffee Beans",
        "Filtered Water",
        "Steamed Milk",
        "Cocoa Powder",
        "Cinnamon",
      ],
      prepTime: "5 min",
      servings: 1,
      difficulty: "Easy",
      category: "beverages",
    },
    {
      id: 7,
      name: "Grilled Salmon",
      description: "Atlantic salmon with herb crust and lemon butter sauce",
      image:
        "https://images.pexels.com/photos/1516415/pexels-photo-1516415.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      ingredients: [
        "Atlantic Salmon",
        "Fresh Dill",
        "Parsley",
        "Lemon",
        "Butter",
        "Garlic",
        "Olive Oil",
        "Sea Salt",
        "White Pepper",
      ],
      prepTime: "20 min",
      servings: 2,
      difficulty: "Medium",
      category: "mains",
    },
    {
      id: 8,
      name: "Berry Parfait",
      description: "Layered yogurt parfait with fresh berries and granola",
      image:
        "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      ingredients: [
        "Greek Yogurt",
        "Fresh Strawberries",
        "Blueberries",
        "Raspberries",
        "Honey",
        "Granola",
        "Mint Leaves",
        "Vanilla Extract",
      ],
      prepTime: "10 min",
      servings: 2,
      difficulty: "Easy",
      category: "desserts",
    },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? foodItems
      : foodItems.filter((item) => item.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Food & Ingredients
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the stories behind each dish through detailed ingredient
            breakdowns, preparation techniques, and stunning visual
            presentations.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-red-500 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 hover:bg-red-100 hover:text-red-600 shadow-md"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Food Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl group"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${getDifficultyColor(
                      item.difficulty
                    )}`}
                  >
                    {item.difficulty}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{item.prepTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{item.servings}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {item.description}
                </p>

                <div
                  className={`transition-all duration-500 ${
                    hoveredItem === item.id
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  <div className="border-t pt-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <ChefHat className="h-4 w-4 text-red-500" />
                      <h4 className="font-semibold text-gray-900">
                        Ingredients:
                      </h4>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {item.ingredients.map((ingredient, index) => (
                        <div
                          key={index}
                          className="bg-red-50 text-red-800 px-3 py-2 rounded-lg text-sm font-medium border border-red-200"
                        >
                          {ingredient}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{item.prepTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{item.servings}</span>
                    </div>
                  </div>
                  <button className="text-red-500 hover:text-red-600 transition-colors duration-300">
                    <Eye className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodGallery;
