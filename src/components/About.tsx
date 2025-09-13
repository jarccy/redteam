import React from "react";
import { Award, Heart, Leaf } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Passion for Quality",
      description:
        "Every dish is prepared with love and attention to detail, ensuring the highest quality in every bite.",
    },
    {
      icon: <Leaf className="h-8 w-8 text-green-500" />,
      title: "Fresh Ingredients",
      description:
        "We source only the freshest, locally-grown ingredients to support our community and environment.",
    },
    {
      icon: <Award className="h-8 w-8 text-yellow-500" />,
      title: "Culinary Excellence",
      description:
        "Our award-winning chefs bring years of experience and creativity to every plate we serve.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Culinary Philosophy
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              At Savoria, we believe that great food is more than just
              sustenance—it's an art form, a celebration of culture, and a way
              to bring people together. Our commitment to excellence drives us
              to carefully select each ingredient and masterfully craft every
              dish.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From farm to table, we maintain the highest standards of quality
              and sustainability. Our chefs work tirelessly to create innovative
              dishes that honor traditional techniques while embracing modern
              culinary innovations.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3">{value.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Chef preparing food"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-red-500 text-white p-6 rounded-2xl shadow-lg">
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
