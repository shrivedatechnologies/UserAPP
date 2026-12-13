import image1 from "../images/indian-thali.jpg";
import image2 from "../images/paneer-curry.jpg";
import image3 from "../images/roti-sabzi.jpg";
import image4 from "../images/dal-rice.jpg";
import image5 from "../images/biryani.jpg";
import image6 from "../images/idli-dosa.jpg";


export const MENU = [
  {
    id: "1",
    name: "Home Thali",
    desc: "3 roti, dal, sabzi, rice, salad",
    price: 110,
    tag: "Veg",
    image: image3,
  },
  {
    id: "2",
    name: "Paneer Special",
    desc: "Paneer masala, 3 roti, jeera rice, sweet",
    price: 130,
    tag: "Veg",
    image: image2,
  },
  {
    id: "3",
    name: "Maharashtrian Meal",
    desc: "Bhakri, pithla, thecha, rice, koshimbir",
    price: 100,
    tag: "Veg",
    image: image1,
  },
  {
    id: "4",
    name: "Dal Khichdi Comfort",
    desc: "Khichdi, kadhi, papad, pickle",
    price: 80,
    tag: "Light",
    image: image4,
  },
  {
    id: "5",
    name: "Idli Dosa Combo",
    desc: "Idli, dosa, sambar, coconut chutney",
    price: 110,
    tag: "Veg",
    image: image6,
  },
  {
    id: "6",
    name: "Chicken Thali",
    desc: "Chicken curry, 3 roti, rice, onion",
    price: 150,
    tag: "Non-veg",
    image: image5,
  },
];

export const ZONES = [
  { id: "A", name: "Zone A · within 3 km", fee: 20 },
  { id: "B", name: "Zone B · 3–6 km", fee: 40 },
  { id: "C", name: "Zone C · 6–10 km", fee: 60 },
];

export const SLOTS = [
  "12:00 PM – 1:00 PM",
  "1:00 PM – 2:00 PM",
  "2:00 PM – 3:00 PM",
  "7:00 PM – 8:00 PM",
];

export const MONTHLY_BASE = 3000;
