function Menu({ items }) {
  return (
    <div className="menu-container">
      {items.map((item) => {
        let testId = "";

        if (item.category === "breakfast") testId = "menu-item-breakfast";
        if (item.category === "lunch") testId = "menu-item-lunch";
        if (item.category === "shakes") testId = "menu-item-shakes";

        return (
          <div key={item.id} className="menu-item" data-test-id={testId}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <p>{item.category}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Menu;
