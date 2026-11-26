import { useState } from "react";

function App() {
  return (
    <>
      <nav>Admin Store</nav>
      <div className="container">
        <br />
        <div className="product">
          <img
            src="https://png.pngtree.com/png-clipart/20250809/original/pngtree-pink-flip-phone-cartoon-png-image_21657507.png"
            width={150}
          />
        </div>
        <div className="actions">
          <button className="plus">+</button>
          <p>0</p>
          <button className="minus">-</button>
        </div>
      </div>
    </>
  );
}

export default App;
