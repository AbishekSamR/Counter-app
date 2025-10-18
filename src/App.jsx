import { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("count");
    try {
      return saved ? JSON.parse(saved) : 0;
    } catch {
      return 0;
    }
  });

  const increment = () => {
    setCount((pre) => pre + 1);
  };

  const decrement = () => {
    if (count === 0) {
      alert("Can not decrement below Zero");
      return;
    }
    setCount((pre) => pre - 1);
  };

  const clearCount = () => {
    setCount(0);
    localStorage.removeItem("count");
  };

  useEffect(() => {
    localStorage.setItem("count", JSON.stringify(count));
  }, [count]);
  return (
    <>
      <div className="app-container">
        <marquee scrollamount="10">
          Welcome to Counter App {"   "}
          <span>Current Count : {count}</span>
        </marquee>
        <div className="counter-container">
          <h1>Counter App</h1>
          <h2>
            Count : <span>{count}</span>
          </h2>
          <button className="increment-button" onClick={increment}>
            Increment
          </button>
          <button className="decrement-button" onClick={decrement}>
            Decrement
          </button>
          <button className="clear-button" onClick={clearCount}>
            Clear count
          </button>
        </div>
      </div>
    </>
  );
};

export default App;
