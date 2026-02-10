import type { StaticImageData } from "next/image";

import burgerB1 from "../images/burger/b1.png";
import burgerB2 from "../images/burger/b2.png";
import burgerTower from "../images/burger/tower.png";
import burgerTowerCheese from "../images/burger/tower_cheese.png";
import burgerB3 from "../images/burger/b3.png";
import burgerB4 from "../images/burger/b4.png";
import burgerB5 from "../images/burger/b5.png";
import burgerZcb from "../images/burger/zcb.png";
import burgerPaati from "../images/burger/paati.png";

import shawarmaS1 from "../images/shawarma/s1.png";
import shawarmaS2 from "../images/shawarma/s2.png";
import shawarmaS3 from "../images/shawarma/s3.png";
import shawarmaS4 from "../images/shawarma/s4.png";
import shawarmaS5 from "../images/shawarma/s5.png";
import shawarmaS6 from "../images/shawarma/s6.png";

import fries1 from "../images/fries/fries1.png";
import fries2 from "../images/fries/fries2.png";
import fries3 from "../images/fries/fries3.png";
import friesBmf from "../images/fries/bmf.png";
import friesSmf from "../images/fries/smf.png";

import hotWings1 from "../images/Hotwings/hw1.png";
import nuggets1 from "../images/Nugeets/n1.png";

import parathaP1 from "../images/pratha/p1.png";
import parathaP2 from "../images/pratha/p2.png";
import parathaP3 from "../images/pratha/p3.png";

import pasta1 from "../images/pasta/ps1.png";
import pasta2 from "../images/pasta/ps2.png";

import pizza1 from "../images/pizza/p1.png";
import pizza2 from "../images/pizza/p2.png";

import bbq1 from "../images/bbq/b1.png";
import bbq2 from "../images/bbq/b2.png";



import sand1 from "../images/sandwish/s1.png";
import sand2 from "../images/sandwish/s2.png";

export interface ProductVariant {
  size: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price?: number;
  variants?: ProductVariant[];
  image: StaticImageData;
  featured: boolean;
  description?: string;
}

export const products: Product[] = [
  // ===== PIZZA REGULAR FLAVOUR (10 items) =====
  {
    id: "pizza_reg_001",
    name: "Chicken Tikka",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 350 },
      { size: "M", price: 600 },
      { size: "L", price: 900 },
      { size: "XL", price: 1350 },
    ],
    image: pizza1,
    featured: true,
    description: "Spicy chicken tikka on pizza",
  },
  {
    id: "pizza_reg_002",
    name: "Chicken Fajita",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 350 },
      { size: "M", price: 600 },
      { size: "L", price: 900 },
      { size: "XL", price: 1350 },
    ],
    image: pizza1,
    featured: false,
    description: "Sizzling chicken fajita",
  },
  {
    id: "pizza_reg_003",
    name: "Hot & Spicy",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 350 },
      { size: "M", price: 600 },
      { size: "L", price: 900 },
      { size: "XL", price: 1350 },
    ],
    image: pizza2,
    featured: false,
    description: "Extra spicy chicken",
  },
  {
    id: "pizza_reg_004",
    name: "Chicken BBQ",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 400 },
      { size: "M", price: 650 },
      { size: "L", price: 950 },
      { size: "XL", price: 1400 },
    ],
    image: pizza2,
    featured: false,
    description: "BBQ marinated chicken",
  },
  {
    id: "pizza_reg_005",
    name: "Malai Boti",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 400 },
      { size: "M", price: 650 },
      { size: "L", price: 950 },
      { size: "XL", price: 1400 },
    ],
    image: pizza1,
    featured: false,
    description: "Creamy malai chicken",
  },
  {
    id: "pizza_reg_006",
    name: "Chicken Tandoori",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 350 },
      { size: "M", price: 600 },
      { size: "L", price: 900 },
      { size: "XL", price: 1350 },
    ],
    image: pizza1,
    featured: false,
    description: "Tandoori spiced chicken",
  },
  {
    id: "pizza_reg_007",
    name: "Chicken Achari",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 350 },
      { size: "M", price: 600 },
      { size: "L", price: 900 },
      { size: "XL", price: 1350 },
    ],
    image: pizza1,
    featured: false,
    description: "Tangy achari flavored",
  },
  {
    id: "pizza_reg_008",
    name: "Vegi Lover",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 350 },
      { size: "M", price: 600 },
      { size: "L", price: 900 },
      { size: "XL", price: 1350 },
    ],
    image: pizza2,
    featured: false,
    description: "Mixed vegetables pizza",
  },
  {
    id: "pizza_reg_009",
    name: "Cheez Lover",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 350 },
      { size: "M", price: 600 },
      { size: "L", price: 900 },
      { size: "XL", price: 1350 },
    ],
    image: pizza2,
    featured: false,
    description: "Extra cheese pizza",
  },
  {
    id: "pizza_reg_010",
    name: "Pepperoni Lover",
    category: "pizza_regular",
    variants: [
      { size: "S", price: 350 },
      { size: "M", price: 600 },
      { size: "L", price: 900 },
      { size: "XL", price: 1350 },
    ],
    image: pizza2,
    featured: false,
    description: "Pepperoni special pizza",
  },

  // ===== PIZZA SPECIAL FLAVOUR (8 items) =====
  {
    id: "pizza_spl_001",
    name: "Taste Land Supreme",
    category: "pizza_special",
    variants: [
      { size: "M", price: 900 },
      { size: "L", price: 1200 },
      { size: "XL", price: 1700 },
    ],
    image: pizza1,
    featured: false,
    description: "Premium supreme pizza",
  },
  {
    id: "pizza_spl_002",
    name: "Crown Crust",
    category: "pizza_special",
    variants: [
      { size: "M", price: 900 },
      { size: "L", price: 1200 },
      { size: "XL", price: 1700 },
    ],
    image: pizza1,
    featured: false,
    description: "Pizza with crown crust",
  },
  {
    id: "pizza_spl_003",
    name: "Kabab Crust",
    category: "pizza_special",
    variants: [
      { size: "M", price: 900 },
      { size: "L", price: 1200 },
      { size: "XL", price: 1700 },
    ],
    image: pizza1,
    featured: false,
    description: "Kabab stuffed crust",
  },
  {
    id: "pizza_spl_004",
    name: "Royal Crust",
    category: "pizza_special",
    variants: [
      { size: "M", price: 900 },
      { size: "L", price: 1200 },
      { size: "XL", price: 1700 },
    ],
    image: pizza1,
    featured: false,
    description: "Royal style crust",
  },
  {
    id: "pizza_spl_005",
    name: "Nawa Crust",
    category: "pizza_special",
    variants: [
      { size: "M", price: 950 },
      { size: "L", price: 1200 },
      { size: "XL", price: 1700 },
    ],
    image: pizza1,
    featured: false,
    description: "New style crust",
  },
  {
    id: "pizza_spl_006",
    name: "Donut Flower",
    category: "pizza_special",
    variants: [
      { size: "L", price: 1700 },
      { size: "XL", price: 1700 },
    ],
    image: pizza1,
    featured: false,
    description: "Only for serve in",
  },
  {
    id: "pizza_spl_007",
    name: "Bihari Kabab",
    category: "pizza_special",
    variants: [
      { size: "M", price: 900 },
      { size: "L", price: 1700 },
    ],
    image: pizza2,
    featured: false,
    description: "Bihari special kabab",
  },
  {
    id: "pizza_spl_008",
    name: "Lazeez Lahori",
    category: "pizza_special",
    variants: [
      { size: "L", price: 1700 },
    ],
    image: pizza2,
    featured: false,
    description: "Lahori style special",
  },

  // ===== BURGERS (6 types) =====
  {
    id: "burger_001",
    name: "Taste Land Sp Burger",
    category: "burgers",
    price: 500,
    image: burgerB1,
    featured: true,
    description: "Grill + Cheez Blast",
  },
  {
    id: "burger_002",
    name: "Special Zinger Burger",
    category: "burgers",
    price: 300,
    image: burgerB2,
    featured: true,
    description: "Crispy zinger",
  },
  {
    id: "burger_003",
    name: "Tower Burger",
    category: "burgers",
    price: 480,
    image: burgerTower,
    featured: false,
    description: "Tall and delicious",
  },
  {
    id: "burger_004",
    name: "Hot & Spicy Burger",
    category: "burgers",
    price: 280,
    image: burgerB3,
    featured: false,
    description: "Extra spicy",
  },
  {
    id: "burger_005",
    name: "Chicken Burger",
    category: "burgers",
    price: 250,
    image: burgerB4,
    featured: false,
    description: "Classic chicken",
  },
  {
    id: "burger_006",
    name: "Crazy Burger",
    category: "burgers",
    price: 480,
    image: burgerB5,
    featured: false,
    description: "Bold flavors",
  },

  // ===== ROLLS & WRAPS (13 items) =====
  {
    id: "wrap_001",
    name: "Taste Land Sp Roll",
    category: "rolls_wraps",
    price: 400,
    image: shawarmaS1,
    featured: true,
    description: "Boom Boom special",
  },
  {
    id: "wrap_002",
    name: "Chicken Roll Paratha",
    category: "rolls_wraps",
    price: 250,
    image: parathaP1,
    featured: true,
    description: "Soft paratha wrap",
  },
  {
    id: "wrap_003",
    name: "Zinger Roll Paratha",
    category: "rolls_wraps",
    price: 300,
    image: parathaP2,
    featured: false,
    description: "Crispy zinger",
  },
  {
    id: "wrap_004",
    name: "Zinger Shawarma",
    category: "rolls_wraps",
    price: 250,
    image: shawarmaS1,
    featured: false,
    description: "Spicy shawarma",
  },
  {
    id: "wrap_005",
    name: "Pizza Shawarma",
    category: "rolls_wraps",
    price: 250,
    image: shawarmaS6,
    featured: false,
    description: "Pizza style wrap",
  },
  {
    id: "wrap_006",
    name: "Matka Pizza",
    category: "rolls_wraps",
    price: 600,
    image: shawarmaS2,
    featured: false,
    description: "Large wrap",
  },
  {
    id: "wrap_007",
    name: "Cheez Burger",
    category: "rolls_wraps",
    price: 350,
    image: burgerZcb,
    featured: true,
    description: "Cheesy wrap",
  },
  {
    id: "wrap_008",
    name: "Cheez Paratha Roll",
    category: "rolls_wraps",
    price: 350,
    image: parathaP3,
    featured: false,
    description: "Cheesy paratha",
  },
  {
    id: "wrap_009",
    name: "Malai Botti Shawarma",
    category: "rolls_wraps",
    price: 270,
    image: shawarmaS2,
    featured: false,
    description: "Creamy malai",
  },
  {
    id: "wrap_010",
    name: "Tikka Shawarma",
    category: "rolls_wraps",
    price: 200,
    image: shawarmaS3,
    featured: false,
    description: "Tikka spiced",
  },
  {
    id: "wrap_011",
    name: "Kabab Shawarma",
    category: "rolls_wraps",
    price: 170,
    image: shawarmaS4,
    featured: false,
    description: "Kabab stuffed",
  },
  {
    id: "wrap_012",
    name: "Grill Shawarma",
    category: "rolls_wraps",
    price: 250,
    image: shawarmaS5,
    featured: false,
    description: "Grilled",
  },
  {
    id: "wrap_013",
    name: "Grill Burger",
    category: "rolls_wraps",
    price: 350,
    image: burgerPaati,
    featured: false,
    description: "Grilled burger wrap",
  },

  // ===== BBQ (8 items) =====
  {
    id: "bbq_001",
    name: "Chicken Tikka",
    category: "bbq",
    price: 150,
    image: bbq1,
    featured: true,
    description: "Spicy BBQ tikka",
  },
  {
    id: "bbq_002",
    name: "Chicken Kabab",
    category: "bbq",
    price: 150,
    image: bbq2,
    featured: false,
    description: "Grilled kabab",
  },
  {
    id: "bbq_003",
    name: "Chicken Sina Pc",
    category: "bbq",
    price: 400,
    image: bbq1,
    featured: false,
    description: "Chest piece",
  },
  {
    id: "bbq_004",
    name: "Chicken Leg Pc",
    category: "bbq",
    price: 350,
    image: bbq2,
    featured: false,
    description: "Leg portion",
  },
  {
    id: "bbq_005",
    name: "Malai Botti Sekh",
    category: "bbq",
    price: 200,
    image: bbq1,
    featured: false,
    description: "Creamy skewer",
  },
  {
    id: "bbq_006",
    name: "Grill Fish 1kg",
    category: "bbq",
    price: 1400,
    image: bbq2,
    featured: false,
    description: "Full grilled fish",
  },
  {
    id: "bbq_007",
    name: "Chicken Pakora 1kg",
    category: "bbq",
    price: 800,
    image: bbq1,
    featured: false,
    description: "Fried chicken",
  },
  {
    id: "bbq_008",
    name: "Fry Fish 1kg",
    category: "bbq",
    price: 1500,
    image: bbq2,
    featured: false,
    description: "Fried fish",
  },

  // ===== FRIES & NUGGETS (7 types, Half & Full) =====
  {
    id: "fries_001",
    name: "Taste Land Sp Fries",
    category: "fries_nuggets",
    variants: [
      { size: "Half", price: 400 },
      { size: "Full", price: 750 },
    ],
    image: fries1,
    featured: true,
    description: "Special fries",
  },
  {
    id: "fries_002",
    name: "Loaded Fries",
    category: "fries_nuggets",
    variants: [
      { size: "Half", price: 350 },
      { size: "Full", price: 650 },
    ],
    image: fries2,
    featured: true,
    description: "Loaded with toppings",
  },
  {
    id: "fries_003",
    name: "Cheese Fries",
    category: "fries_nuggets",
    variants: [
      { size: "Half", price: 350 },
      { size: "Full", price: 650 },
    ],
    image: fries3,
    featured: false,
    description: "Cheese covered",
  },
  {
    id: "fries_004",
    name: "Mayo Garlic Fries",
    category: "fries_nuggets",
    variants: [
      { size: "Half", price: 250 },
      { size: "Full", price: 350 },
    ],
    image: friesBmf,
    featured: false,
    description: "Garlic mayo",
  },
  {
    id: "fries_005",
    name: "Cheez Fries",
    category: "fries_nuggets",
    variants: [
      { size: "Half", price: 300 },
      { size: "Full", price: 400 },
    ],
    image: friesSmf,
    featured: false,
    description: "Extra cheese",
  },
  {
    id: "fries_006",
    name: "Masla Fries",
    category: "fries_nuggets",
    variants: [
      { size: "Half", price: 150 },
      { size: "Full", price: 200 },
    ],
    image: fries1,
    featured: false,
    description: "Spiced fries",
  },
  {
    id: "fries_007",
    name: "Chicken Nuggets",
    category: "fries_nuggets",
    variants: [
      { size: "6pc", price: 250 },
      { size: "12pc", price: 450 },
    ],
    image: nuggets1,
    featured: false,
    description: "Crispy nuggets",
  },

  // ===== WINGS (3 types, 6pc & 12pc) =====
  {
    id: "wings_001",
    name: "Crunchy Wings",
    category: "wings",
    variants: [
      { size: "6pc", price: 350 },
      { size: "12pc", price: 650 },
    ],
    image: hotWings1,
    featured: true,
    description: "Crispy wings",
  },
  {
    id: "wings_002",
    name: "Peri Peri Wings",
    category: "wings",
    variants: [
      { size: "6pc", price: 400 },
      { size: "12pc", price: 750 },
    ],
    image: hotWings1,
    featured: false,
    description: "Spicy peri peri",
  },
  {
    id: "wings_003",
    name: "BBQ Honey Wings",
    category: "wings",
    variants: [
      { size: "6pc", price: 400 },
      { size: "12pc", price: 750 },
    ],
    image: hotWings1,
    featured: false,
    description: "Sweet BBQ honey",
  },

  // ===== SPECIAL PASTA (5 types, Half & Full) =====
  {
    id: "pasta_001",
    name: "Taste Land Sp Pasta",
    category: "pasta",
    variants: [
      { size: "Half", price: 450 },
      { size: "Full", price: 850 },
    ],
    image: pasta1,
    featured: true,
    description: "Special pasta",
  },
  {
    id: "pasta_002",
    name: "Macroni Pasta",
    category: "pasta",
    variants: [
      { size: "Half", price: 400 },
      { size: "Full", price: 800 },
    ],
    image: pasta2,
    featured: false,
    description: "Classic macaroni",
  },
  {
    id: "pasta_003",
    name: "Red Sous Pasta",
    category: "pasta",
    variants: [
      { size: "Half", price: 400 },
      { size: "Full", price: 800 },
    ],
    image: pasta2,
    featured: false,
    description: "Red sauce pasta",
  },
  {
    id: "pasta_004",
    name: "Creamy Pasta",
    category: "pasta",
    variants: [
      { size: "Half", price: 400 },
      { size: "Full", price: 800 },
    ],
    image: pasta2,
    featured: false,
    description: "Creamy sauce",
  },
  {
    id: "pasta_005",
    name: "Crunchy Pasta",
    category: "pasta",
    variants: [
      { size: "Half", price: 400 },
      { size: "Full", price: 800 },
    ],
    image: pasta1,
    featured: false,
    description: "Crispy pasta",
  },

  // ===== SANDWICH (2 types) =====
  {
    id: "sandwich_001",
    name: "Mexican Sandwich",
    category: "sandwich",
    price: 750,
    image: sand1,
    featured: true,
    description: "Mexican style",
  },
  {
    id: "sandwich_002",
    name: "Calazone Sandwich",
    category: "sandwich",
    price: 850,
    image: sand2,
    featured: false,
    description: "Calzone style",
  },
];
