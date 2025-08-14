import { useState } from "react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    name: "Superhero Lamp",
    category: "Kids",
    price: 200000,
    description: "Inspire your kids with superhero-themed light.",
    image: "//Users/user/Downloads/WhatsApp Unknown 2025-08-14 at 19.48.22/WhatsApp Image 2025-08-14 at 19.38.14 (1).jpeg"
  },
  {
    name: "Scripture Lamp",
    category: "Adult",
    price: 250000,
    description: "Motivate with inspiring scriptures.",
    image: "//Users/user/Downloads/WhatsApp Unknown 2025-08-14 at 19.48.22/WhatsApp Image 2025-08-14 at 19.38.14.jpeg"
  },
  {
    name: "Custom face Lamp",
    category: "Custom",
    price: 300000,
    description: "Personalized design for special occasions.",
    image: "//Users/user/Downloads/WhatsApp Unknown 2025-08-14 at 19.48.22/WhatsApp Image 2025-08-14 at 19.38.13.jpeg"
  }
];

export default function Products() {
  const [filter, setFilter] = useState("All");

  const filteredProducts = filter === "All" ? products : products.filter(p => p.category === filter);

  return (
    <div style={{padding:"20px"}}>
      <h2>Our Products</h2>
      <div style={{marginBottom:"10px"}}>
        <button onClick={()=>setFilter("All")}>All</button>
        <button onClick={()=>setFilter("Kids")}>Kids</button>
        <button onClick={()=>setFilter("Adult")}>Adult</button>
        <button onClick={()=>setFilter("Custom")}>Custom</button>
      </div>
      <div style={{display:"flex", flexWrap:"wrap", gap:"20px"}}>
        {filteredProducts.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
}
