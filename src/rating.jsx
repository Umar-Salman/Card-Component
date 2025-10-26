import { useState } from "react";
import "./App.css";

function Rating({ onRate }) {
  const [rating, setRating] = useState(0);

  const handleClick = (value) => {
    setRating(value);
    onRate(); // 👈 trigger count increase in parent
  };

  return (
    <div className="d-flex">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          onClick={() => handleClick(value)}
          className="btn p-0 border-0 bg-transparent"
        >
          <i
            className={`fa-star ${
              value <= rating ? "fa-solid text-danger" : "fa-regular text-danger"
            }`}
            style={{
              fontSize: "15px",
              cursor: "pointer",
              color: "white",
              marginTop: "30px",
            }}
          ></i>
        </button>
      ))}
    </div>
  );
}

export default Rating;
