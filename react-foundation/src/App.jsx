import { useState } from "react";

function App() {
  const [number, setnumber] = useState(0);

  return (
    <>
      <nav>Admin Store</nav>
      <div className="container">
        <br />
        <div className="product">
          {!number ? (
            <p>out of stuck</p>
          ) : (
            <img
              src="https://png.pngtree.com/png-clipart/20250809/original/pngtree-pink-flip-phone-cartoon-png-image_21657507.png"
              width={150}
              alt="Phone"
            />
          )}
        </div>
        <div className="actions">
          <button className="plus" onClick={() => setnumber(number + 1)}>
            +
          </button>
          <p>{number}</p>
          <button
            className="minus"
            onClick={() => setnumber(number > 0 ? number - 1 : 0)}
          >
            -
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
