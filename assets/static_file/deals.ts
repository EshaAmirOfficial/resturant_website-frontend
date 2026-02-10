import type { StaticImageData } from "next/image";

import deal1 from "../images/deals/deal1.png";
import deal2 from "../images/deals/deal2.png";
import deal3 from "../images/deals/deal3.png";
import deal4 from "../images/deals/deal4.png";
import deal6 from "../images/deals/deal6.jpg";
import deal8 from "../images/deals/deal8.jpg";
import deal10 from "../images/deals/deal10.png";
import deal11 from "../images/deals/deal11.png";
export interface Deal {
  id: string;
  name: string;
  description: string;
  originalPrice?: number;
  discountedPrice: number;
  discount?: string;
  image: StaticImageData;
  popular?: boolean;
  items: string[];
}

export const deals: Deal[] = [
  {
    id: "deal_001",
    name: "Deal 01",
    description: "1 Small Pizza + 1 Reg Drink",
    discountedPrice: 400,
    image: deal1,
    popular: true,
    items: ["1 Small Pizza", "1 Regular Drink"],
  },
  {
    id: "deal_002",
    name: "Deal 02",
    description: "2 Small Pizza + 1 Liter",
    discountedPrice: 800,
    image: deal2,
    popular: true,
    items: ["2 Small Pizza", "1 Liter Drink"],
  },
  {
    id: "deal_003",
    name: "Deal 03",
    description: "2 Large Pizza + 1.5 Liter",
    discountedPrice: 1750,
    image: deal3,
    popular: true,
    items: ["2 Large Pizza", "1.5 Liter Drink"],
  },
  {
    id: "deal_004",
    name: "Deal 04",
    description: "1 Large Pizza + 1 Liter",
    discountedPrice: 1000,
    image: deal4,
    popular: true,
    items: ["1 Large Pizza", "1 Liter Drink"],
  },
  {
    id: "deal_005",
    name: "Deal 05",
    description: "1 Large Pizza + 1 Medium Pizza + 1.5 Liter",
    discountedPrice: 1600,
    image: deal1,
    popular: true,
    items: ["1 Large Pizza", "1 Medium Pizza", "1.5 Liter Drink"],
  },
  {
    id: "deal_006",
    name: "Deal 06",
    description: "2 Zinger Burger + 1 Half Liter",
    discountedPrice: 650,
    image: deal6,
    popular: true,
    items: ["2 Zinger Burger", "1 Half Liter Drink"],
  },
  {
    id: "deal_007",
    name: "Deal 07",
    description: "1 XL Pizza + 1 Liter",
    discountedPrice: 1400,
    image: deal4,
    popular: false,
    items: ["1 XL Pizza", "1 Liter Drink"],
  },
  {
    id: "deal_008",
    name: "Deal 08",
    description: "3 Malai Botti Shawarma + 1 Liter",
    discountedPrice: 900,
    image: deal8,
    popular: false,
    items: ["3 Malai Botti Shawarma", "1 Liter Drink"],
  },
  {
    id: "deal_009",
    name: "Deal 09",
    description: "1 Medium Pizza + 1 Half Liter",
    discountedPrice: 700,
    image: deal1,
    popular: false,
    items: ["1 Medium Pizza", "1 Half Liter Drink"],
  },
  {
    id: "deal_010",
    name: "Deal 10",
    description: "2 Zinger Shawarma + 1 Half Liter",
    discountedPrice: 600,
    image: deal10,
    popular: false,
    items: ["2 Zinger Shawarma", "1 Half Liter Drink"],
  },
  {
    id: "deal_family",
    name: "Family Deal",
    description: "2 Large Pizza + 2 Zinger Burger + 2 Zinger Paratha Roll + 2 Liter",
    discountedPrice: 2850,
    image: deal11,
    popular: true,
    items: [
      "2 Large Pizza",
      "2 Zinger Burger",
      "2 Zinger Paratha Roll",
      "2 Liter Drinks",
    ],
  },
];
