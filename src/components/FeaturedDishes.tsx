import React, { useState } from "react";
import { Clock, Users, Star } from "lucide-react";

interface Dish {
  id: number;
  name: string;
  description: string;
  image: string;
  ingredients: string[];
  cookTime: string;
  servings: number;
  rating: number;
  price: string;
}

const FeaturedDishes = () => {
  const [hoveredDish, setHoveredDish] = useState<number | null>(null);

  const dishes: Dish[] = [
    {
      id: 1,
      name: "Truffle Risotto",
      description:
        "Creamy Arborio rice with black truffle, aged Parmesan, and fresh herbs",
      image:
        "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      ingredients: [
        "Arborio Rice",
        "Black Truffle",
        "Parmesan Cheese",
        "White Wine",
        "Vegetable Stock",
        "Shallots",
        "Fresh Thyme",
      ],
      cookTime: "45 min",
      servings: 4,
      rating: 4.9,
      price: "$42",
    },
    {
      id: 2,
      name: "Seared Salmon",
      description:
        "Atlantic salmon with citrus glaze, roasted vegetables, and herb oil",
      image:
        "https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      ingredients: [
        "Atlantic Salmon",
        "red Zest",
        "Asparagus",
        "Baby Carrots",
        "Olive Oil",
        "Fresh Dill",
        "Lemon",
      ],
      cookTime: "25 min",
      servings: 2,
      rating: 4.8,
      price: "$38",
    },
    {
      id: 3,
      name: "Chocolate Soufflé",
      description:
        "Light and airy chocolate soufflé with vanilla bean ice cream",
      image:
        "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      ingredients: [
        "Dark Chocolate",
        "Eggs",
        "Sugar",
        "Butter",
        "Vanilla Extract",
        "Heavy Cream",
        "Cocoa Powder",
      ],
      cookTime: "35 min",
      servings: 6,
      rating: 4.9,
      price: "$24",
    },
  ];

  return (
    <section id="dishes" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Dishes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Each dish is crafted with precision, using only the finest
            ingredients to create unforgettable dining experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              onMouseEnter={() => setHoveredDish(dish.id)}
              onMouseLeave={() => setHoveredDish(null)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 font-bold text-red-500">
                  {dish.price}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {dish.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-600">
                      {dish.rating}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {dish.description}
                </p>

                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{dish.cookTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{dish.servings} servings</span>
                  </div>
                </div>

                <div
                  className={`transition-all duration-300 ${
                    hoveredDish === dish.id
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Ingredients:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {dish.ingredients.map((ingredient, index) => (
                        <span
                          key={index}
                          className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;
