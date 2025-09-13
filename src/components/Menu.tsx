import React, { useState } from "react";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  dietary: string[];
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("appetizers");

  const categories = [
    { id: "appetizers", name: "Appetizers" },
    { id: "mains", name: "Main Courses" },
    { id: "desserts", name: "Desserts" },
    { id: "beverages", name: "Beverages" },
  ];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Burrata Caprese",
      description: "Fresh burrata, heirloom tomatoes, basil oil, aged balsamic",
      price: "$18",
      category: "appetizers",
      dietary: ["Vegetarian"],
    },
    {
      id: 2,
      name: "Seared Scallops",
      description:
        "Pan-seared scallops, cauliflower purée, pancetta, microgreens",
      price: "$24",
      category: "appetizers",
      dietary: ["Gluten-Free"],
    },
    {
      id: 3,
      name: "Beef Wellington",
      description:
        "Prime beef tenderloin, mushroom duxelles, puff pastry, red wine jus",
      price: "$65",
      category: "mains",
      dietary: [],
    },
    {
      id: 4,
      name: "Lobster Thermidor",
      description:
        "Maine lobster, cognac cream sauce, gruyère cheese, herb crust",
      price: "$58",
      category: "mains",
      dietary: ["Gluten-Free"],
    },
    {
      id: 5,
      name: "Chocolate Lava Cake",
      description:
        "Warm chocolate cake, molten center, vanilla ice cream, berry coulis",
      price: "$16",
      category: "desserts",
      dietary: ["Vegetarian"],
    },
    {
      id: 6,
      name: "Crème Brûlée",
      description: "Classic vanilla custard, caramelized sugar, fresh berries",
      price: "$14",
      category: "desserts",
      dietary: ["Vegetarian", "Gluten-Free"],
    },
    {
      id: 7,
      name: "Signature Cocktail",
      description:
        "House-crafted cocktail with premium spirits and fresh ingredients",
      price: "$16",
      category: "beverages",
      dietary: [],
    },
    {
      id: 8,
      name: "Wine Pairing",
      description: "Curated wine selection to complement your meal",
      price: "$12-45",
      category: "beverages",
      dietary: [],
    },
  ];

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section id="menu" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Menu</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our carefully curated selection of dishes, each prepared
            with artisanal techniques and premium ingredients.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-red-500 text-white shadow-lg transform scale-105"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-800 rounded-xl p-6 transition-all duration-300 hover:bg-gray-750 hover:shadow-xl"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-white">{item.name}</h3>
                <span className="text-2xl font-bold text-red-400">
                  {item.price}
                </span>
              </div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {item.description}
              </p>
              {item.dietary.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.dietary.map((diet, index) => (
                    <span
                      key={index}
                      className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {diet}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
