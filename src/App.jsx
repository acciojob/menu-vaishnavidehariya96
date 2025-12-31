import { useState } from "react";
import Menu from "./menu";
import "./styles.css";

const menuData = [
  {
    id: 1,
    name: "Pancakes",
    category: "breakfast",
    price: 5.99,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    name: "Omelette",
    category: "breakfast",
    price: 6.99,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    name: "Burger",
    category: "lunch",
    price: 9.99,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 4,
    name: "Pizza",
    category: "lunch",
    price: 11.99,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 5,
    name: "Chocolate Shake",
    category: "shakes",
    price: 4.99,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 6,
    name: "Vanilla Shake",
    category: "shakes",
    price: 4.49,
    image: "https://via.placeholder.com/150",
  },
];

function App() {
  const [items] = useState(menuData);
  const [category, setCategory] = useState("all");

  const filteredItems =
    category === "all"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <div id="main">
      <h1>Menu</h1>

      <div className="btn-container">
        <button id="filter-btn-1" onClick={() => setCategory("breakfast")}>
          Breakfast
        </button>

        <button id="filter-btn-2" onClick={() => setCategory("lunch")}>
          Lunch
        </button>

        <button id="filter-btn-3" onClick={() => setCategory("shakes")}>
          Shakes
        </button>
      </div>

      <Menu items={filteredItems} />
    </div>
  );
}

export default App;
