import { useState } from "react";
// import rice from "../assets/all/riceduck.jpg";
import rice1 from "../assets/all/riceduck.webp";
import ceviche from "../assets/all/ceviche.jpg";
import pieces from "../assets/all/duck/pieces.jpg";
import jora from "../assets/all/duck/jora.jpg";
import dientes from "../assets/all/duck/dientes.jpg";
import comino from "../assets/all/duck/comino.jpg";
import pimienta from "../assets/all/duck/pimienta.jpg";
import arroz from "../assets/all/duck/arroz.jpg";
import culantro from "../assets/all/duck/culantro.jpg";
import arvejas from "../assets/all/duck/arvejas.jpg";
import zanahoria from "../assets/all/duck/zanahoria.jpg";
import pimiento from "../assets/all/duck/pimiento.jpg";
import cebolla from "../assets/all/duck/cebolla.webp";
import aji from "../assets/all/duck/aji.jpg";
import zapallo from "../assets/all/duck/zapallo.jpeg";
import cerveza from "../assets/all/duck/cerveza.jpg";
import aceite from "../assets/all/duck/aceite.jpg";
import sal from "../assets/all/duck/sal.jpg";

import choclo from "../assets/all/ceviche/choclo.webp";
import limon from "../assets/all/ceviche/limon.webp";
import azucar from "../assets/all/ceviche/azucar.jpg";
import huevo from "../assets/all/ceviche/huevo.jpg";
import toyo from "../assets/all/ceviche/toyo.jpg";

import step1 from "../assets/all/duck/step/step1.jpg";
import step2 from "../assets/all/duck/step/step2.jpg";
import step3 from "../assets/all/duck/step/step3.webp";

import step11 from "../assets/all/ceviche/step/step1.jpg";
import step22 from "../assets/all/ceviche/step/step2.webp";
import step33 from "../assets/all/ceviche/step/step3.jpg";

import {
  CookingPot,
  Clock,
  Users,
  ChefHat,
  Star,
  Utensils,
} from "lucide-react";

interface Recipe {
  id: number;
  name: string;
  description: string;
  mainImage: string;
  processImages: string[];
  ingredients: { name: string; amount: string; image: string }[];
  steps: { stage: string; details: string[] }[];
  tips: string[];
  nutritions: { name: string; amount: string }[];
  cookTime: string;
  prepTime: string;
  servings: number;
  heart: boolean;
}

const RecipeShowcase = () => {
  const [selectedRecipe, setSelectedRecipe] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const [mainHeader, setMainHeader] = useState<string>(rice1);

  const recipes: Recipe[] = [
    {
      id: 1,
      name: "Arroz con Pato",
      description:
        "Una receta que combina magistralmente los ingredientes y resalta lo mejor del sabor de un pato macerado y un arroz con mucho aroma para satisfacer los paladares más exigentes.",
      mainImage: rice1,
      processImages: [step1, step2, step3],
      ingredients: [
        {
          name: "Piezas de pato",
          amount: "10 piezas",
          image: pieces,
        },
        {
          name: "Taza chicha de jora",
          amount: "1 taza",
          image: jora,
        },
        {
          name: "Dientes de ajo triturados",
          amount: "4 dientes",
          image: dientes,
        },
        {
          name: "Comino molido",
          amount: "¼ cdta.",
          image: comino,
        },
        {
          name: "Pimienta negra recién molida",
          amount: "1 cdta.",
          image: pimienta,
        },
        {
          name: "Arroz",
          amount: "1 kg",
          image: arroz,
        },
        {
          name: "Culantro molido",
          amount: "1 taza",
          image: culantro,
        },
        {
          name: "Arvejas",
          amount: "1 taza",
          image: arvejas,
        },
        {
          name: "Zanahorias cortadas en cubos",
          amount: "1 taza",
          image: zanahoria,
        },
        {
          name: "Pimiento grande cortadas en tiras",
          amount: "1 taza",
          image: pimiento,
        },
        {
          name: "Cebolla cortada en cubos",
          amount: "1 taza",
          image: cebolla,
        },
        {
          name: "Ají amarillo molido",
          amount: "2 cdta",
          image: aji,
        },
        {
          name: "Zapallito loche picado",
          amount: "1 rodaja",
          image: zapallo,
        },
        {
          name: "Cerveza negra",
          amount: "1 taza",
          image: cerveza,
        },
        {
          name: "Aceite vegetal",
          amount: "2 cdta",
          image: aceite,
        },
        {
          name: "Sal al gusto.",
          amount: "sal al gusto.",
          image: sal,
        },
      ],
      steps: [
        {
          stage: "Maceración del Pato",
          details: [
            "Agregamos a la chicha de jora, el comino, la pimienta, dos ajos y revolvemos muy bien para integrar.",
            "Añadimos las presas de pato dentro de un bol, luego vertemos la mezcla hecha anteriormente. Revolvemos para impregnar los jugos con el pato.",
            "Tapar y dejar macerando dentro del refrigerador por 8 horas. (Reservamos el líquido del macerado).",
          ],
        },
        {
          stage: "Cocción del Pato",
          details: [
            "Ponemos una cacerola grande con el aceite, esperamos a que se caliente y agregamos las presas de pato para sellar por ambos lados. Una vez dorados retiramos y reservamos.",
            "En la misma cacerola agregamos la cebolla, la cocemos hasta que comiencen a ponerse cristalina y a dorarse ligeramente. Agregamos los ajos restantes, el comino, la pimienta, 2 cucharadas de ají amarillo molidos, el zapallito loche y seguimos revolviendo para que no se queme. Esperamos que se frían bien los ingredientes que agregamos para luego poner nuestro culantro molido. Dejamos cocinar por 10 minutos.",
            "Agregamos el jugo del pato macerado. Comenzamos a revolver por 2 minutos para luego agregar las presas del pato, la mitad de la taza de la cerveza. Revolvemos y dejamos cocinar por 2 minutos.",
            "Agregamos agua hasta la altura de las presas y agregamos la sal a gusto. Dejamos cocinar por aproximadamente 45 minutos a fuego medio bajo.",
            "Una vez cocido el pato, retiramos y reservamos.",
          ],
        },
        {
          stage: "Preparación del Arroz",
          details: [
            "A la cazuela le agregamos una taza de agua más, la media taza de cerveza, la zanahoria, las arveja, el pimiento y por último el arroz. Rectificamos la sal, dejamos que hierva para consumir un poco el agua.",
            "Para terminar bajamos el fuego, tapamos y dejamos cocer entre 25 a 30 minutos.",
            "10 minutos antes de cocer nuestro arroz ponemos las presas de pato para que se mantengan calientes al momento de servir.",
            "En un plato llano servimos abundante arroz coronando con dos presas de pato. ¡A disfrutar!",
          ],
        },
      ],
      tips: [
        "El tiempo de macerado es fundamental porque el pato es una carne dura y debe durar tiempo marinado antes de cocinarse.",
        "Debemos procurar comprar un pato tierno, porque de eso depende lo que demore la carne en ablandarse.",
        "Puedes usar una olla de presión para realizar la cocción del pato y así reducir el tiempo de preparación.",
        "Al servir espolvorea un poco de cilantro fresco por encima del plato.",
      ],
      nutritions: [
        { name: "Calorias", amount: "737 kcal" },
        { name: "Proteinas", amount: "42.0 g" },
        { name: "Carbohidratos", amount: "92.0 g" },
        { name: "Grasas", amount: "22.0 g" },
      ],
      cookTime: "80 min",
      prepTime: "10 min",
      servings: 5,
      heart: false,
    },
    {
      id: 2,
      name: "Tortitas de Choclo y Ceviche",
      description:
        "Una receta fresca y deliciosa que combina la dulzura del choclo con la acidez del ceviche, perfecta para una comida ligera o un aperitivo veraniego.",
      mainImage: ceviche,
      processImages: [step11, step22, step33],
      ingredients: [
        {
          name: "Toyo",
          amount: "500 gr",
          image: toyo,
        },
        {
          name: "Cebollas ",
          amount: "2 und",
          image: cebolla,
        },
        {
          name: "Limones",
          amount: "6 a 8 und",
          image: limon,
        },
        {
          name: "Ajo",
          amount: "1 pizca",
          image: dientes,
        },
        {
          name: "Sal",
          amount: "Al gusto",
          image: sal,
        },
        {
          name: "Aji",
          amount: "Al gusto",
          image: aji,
        },
        {
          name: "Culantro picado",
          amount: "Opcional",
          image: culantro,
        },
        {
          name: "Choclo molido",
          amount: "500 gr",
          image: choclo,
        },
        {
          name: "Huevo",
          amount: "1 und",
          image: huevo,
        },
        {
          name: "Azúcar",
          amount: "1 cdta",
          image: azucar,
        },
        {
          name: "Pimienta",
          amount: "Al gusto",
          image: pimienta,
        },
        {
          name: "Aceite",
          amount: "Al gusto",
          image: aceite,
        },
      ],
      steps: [
        {
          stage: "Preparación del Ceviche",
          details: [
            "Para el ceviche cortar el pescado, en cubos, agregar la sal y el ajo, mezclar para que el pescado se impregne de los sabores.",
            "Cortar las cebollas a la pluma, enjuagar y reservarlo en un poco de agua con sal.",
            "Picar el ají limo y el culantro.",
            "Agregamos el jugo de los limones mezclamos bien, y esto sólo toma unos minutos y agrega la cebolla, corriges la sal y culminas con el ají limo y el culantro.",
          ],
        },
        {
          stage: "Tortita de Choclo",
          details: [
            "Para la tortita de choclo: al choclo molido o licuado agregar 1 huevo, el azúcar, la sal y pimienta, mezclar bien.",
            "Freír en abundante aceite unos 3 a 4 minutos por cada lado a fuego medio escurrir en papel toalla y listo.",
          ],
        },
        {
          stage: "Montaje del Plato",
          details: [
            "Servir acompañado de camote, choclo sancochado y la deliciosa tortita de choclo.",
          ],
        },
      ],
      tips: [
        "Asegúrate de que el pescado o mariscos del cebiche queden totalmente cubiertos con el zumo de limón para una cocción pareja.",
        "Corta la cebolla en tiras finas y uniformes para una mejor mezcla y distribución en el plato.",
      ],
      nutritions: [
        { name: "Calorias", amount: "421 kcal" },
        { name: "Proteinas", amount: "44.0 g" },
        { name: "Carbohidratos", amount: "48.0 g" },
        { name: "Grasas", amount: "9.0 g" },
      ],
      cookTime: "20 min",
      prepTime: "10 min",
      servings: 5,
      heart: false,
    },
  ];

  const currentRecipe = recipes[selectedRecipe];

  const visibleIngredients = showAllIngredients
    ? currentRecipe.ingredients
    : currentRecipe.ingredients.slice(0, 5);

  return (
    <section id="recipes" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-11">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Exibición de Recetas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Guías visuales paso a paso para recrear en casa platos con calidad
            de restaurante, con detalles precisos de ingredientes y técnicas
            profesionales.
          </p>
        </div>

        {/* Recipe Selector */}
        <div className="flex justify-center mb-12 gap-4">
          {recipes.map((recipe, index) => (
            <button
              key={recipe.id}
              onClick={() => {
                setSelectedRecipe(index);
                setActiveStep(0);
                setShowAllIngredients(false);
                setMainHeader(recipe.mainImage);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedRecipe === index
                  ? "bg-red-500 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 hover:bg-red-100 hover:text-red-600 shadow-md"
              }`}
            >
              {recipe.name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="relative h-96">
                <img
                  src={mainHeader}
                  alt={currentRecipe.name}
                  className="w-full h-full object-cover"
                />
                {mainHeader !== currentRecipe.mainImage && (
                  <div
                    className="absolute top-4 right-4 bg-white bg-opacity-50 px-3 py-1 rounded-full select-none cursor-pointer hover:bg-opacity-100 transition-opacity duration-300"
                    onClick={() => setMainHeader(currentRecipe.mainImage)}
                  >
                    X
                  </div>
                )}
              </div>

              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-3xl font-bold text-gray-900">
                    {currentRecipe.name}
                  </h3>
                  <button className="text-red-500 hover:text-red-600 transition-colors duration-300">
                    <Utensils className="h-6 w-6" fill={"red"} />
                  </button>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                  {currentRecipe.description}
                </p>

                <div className="flex items-center space-x-6 mb-6 text-gray-500">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Prep: {currentRecipe.prepTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CookingPot className="h-5 w-5" />
                    <span>Cocción: {currentRecipe.cookTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>{currentRecipe.servings} porciones</span>
                  </div>
                </div>

                {/* Process Images */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {currentRecipe.processImages.map((image, index) => (
                    <div
                      key={index}
                      className="relative group cursor-pointer"
                      onClick={() => setMainHeader(image)}
                    >
                      <img
                        src={image}
                        alt={`Step ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          Paso {index + 1}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cooking Steps */}
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">
                    Pasos de Preparación
                  </h4>

                  <div className="flex items-center gap-2 mb-5">
                    {currentRecipe.steps.map((step, index) => (
                      <div
                        key={index}
                        className={`flex items-start p-2 rounded-xl transition-all duration-300 cursor-pointer ${
                          activeStep === index
                            ? "bg-red-100 border-b-4 border-red-500"
                            : "bg-gray-50 hover:bg-gray-100"
                        }`}
                        onClick={() => setActiveStep(index)}
                      >
                        <strong className="text-gray-700 leading-relaxed">
                          {step.stage}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2 items-center mb-4">
                    {currentRecipe.steps
                      .find((_, index) => index === activeStep)
                      ?.details.map((step, index) => (
                        <div
                          key={index}
                          className={`flex items-start space-x-2 p-4 px-2 rounded-xl w-full transition-all duration-300 cursor-pointer bg-gray-50 hover:bg-gray-100`}
                        >
                          <div
                            className={`min-w-8 min-h-8 rounded-full flex items-center justify-center font-bold text-sm bg-gray-200 text-gray-700`}
                          >
                            {index + 1}
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            {step}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ingredients Panel */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-2xl font-bold text-gray-900">
                  Ingredientes
                </h4>
                <button
                  className="text-red-500 hover:text-red-600 transition-colors duration-300"
                  onClick={() => setShowAllIngredients(!showAllIngredients)}
                >
                  {showAllIngredients ? "Ver menos" : "Ver todos"}
                </button>
              </div>
              <div className="space-y-4">
                {visibleIngredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300"
                  >
                    <img
                      src={ingredient.image}
                      alt={ingredient.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-900">
                        {ingredient.name}
                      </h5>
                      <p className="text-sm text-gray-600">
                        {ingredient.amount}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nutrition Info */}
            <div className="bg-white rounded-3xl p-6 shadow-xl">
              <h4 className="text-xl font-bold text-gray-900 mb-4">
                Información Nutricional
              </h4>
              <div className="space-y-3">
                {currentRecipe.nutritions.map((nutrition, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center"
                  >
                    <span className="text-gray-600">{nutrition.name}:</span>
                    <span className="font-bold text-gray-900">
                      {" "}
                      {nutrition.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chef's Tips */}
            <div className="bg-red-50 rounded-3xl p-6 border border-red-200">
              <div className="flex items-center space-x-2 mb-4">
                <ChefHat className="h-5 w-5 text-red-500" />
                <h4 className="text-xl font-bold text-gray-900">
                  Tips de Chef
                </h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                {currentRecipe.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Star className="h-4 w-4 text-yellow-400 mt-1" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecipeShowcase;
