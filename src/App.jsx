import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import "./App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h1>⚖️ BMI Calculator</h1>
        <h2>Welcome!</h2>
        <p>Calculate your Body Mass Index easily.</p>
        <button onClick={() => navigate("/bmi")}>
          Get Started
        </button>
      </div>
    </div>
  );
}

function Calculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const calculate = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid values!");
      return;
    }

    if (h > 300 || w > 500) {
      setError("Please enter realistic measurements!");
      return;
    }

    navigate("/result", {
      state: { height: h, weight: w }
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h1>BMI Calculator</h1>
        <p>Enter your details</p>

        <form onSubmit={calculate}>
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            step="any"
          />

          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            step="any"
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Calculate BMI</button>
        </form>

        <button className="back" onClick={() => navigate("/")}>
          Home
        </button>
      </div>
    </div>
  );
}

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;

  if (!data) {
    return (
      <div className="container">
        <div className="card">
          <h2>No data found!</h2>
          <button onClick={() => navigate("/bmi")}>
            Go to Calculator
          </button>
        </div>
      </div>
    );
  }

  const bmi = data.weight / ((data.height / 100) ** 2);

  let category = "";

  if (bmi < 18.5)
    category = "Below adult reference range";
  else if (bmi < 25)
    category = "Within adult reference range";
  else if (bmi < 30)
    category = "Above adult reference range";
  else
    category = "High adult BMI range";

  return (
    <div className="container">
      <div className="card">
        <h1>Your BMI Result</h1>

        <div className="result">{bmi.toFixed(2)}</div>

        <h2>{category}</h2>

        <p>Height: {data.height} cm</p>
        <p>Weight: {data.weight} kg</p>

        <p className="note">
          Adult BMI ranges are reference values.
          For people under 18, age-specific growth charts are needed.
        </p>

        <button onClick={() => navigate("/bmi")}>
          Calculate Again
        </button>

        <button className="back" onClick={() => navigate("/")}>
          Home
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<Calculator />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;