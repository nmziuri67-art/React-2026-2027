import { createElement } from "react";

export default function App() {
  return createElement(
    "div",
    { className: "app" },
    createElement("h1", null, "This is the Coffee Shop"),
    createElement(
      "p",
      null,
      "We serve the best coffee in town. Come and enjoy our freshly brewed coffee and delicious pastries.",
    ),
    createElement(
      "button",
      { onClick: () => console.log("Order clicked") },
      "Order Now",
    ),
  );
}

// (
//     <div className="app">
//       <h1>This is the Coffee Shop</h1>
//       <p>
//         We serve the best coffee in town. Come and enjoy our freshly brewed
//         coffee and delicious pastries.
//       </p>
//       <button onClick={() => console.log("Order clicked!")}>Order Now</button>;
//     </div>
//   );
