
Ex06 BMI Calculator
Date:08.112.2026
AIM:To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

DESIGN STEPS
STEP 1: Initialize React Project
Create a new React app using create-react-app.
Install React Router using:
npm install react-router-dom
STEP 2: Set Up Routing
Create routing structure with react-router-dom:

Home route (/) – Intro or Navigation
BMI Calculator route (/bmi)
Result route (/result)
STEP 3: Design the BMI Form Page
Create a form to accept Height (in cm or m) and Weight (in kg).
On form submit, navigate to the result page with entered values via URL query params or context/state.
STEP 4: Handle Input Validation
Check if height and weight are valid numbers.
Optionally, show error messages for invalid inputs.
STEP 5: Perform BMI Calculation
In the result component:
Extract height and weight from the route (URL or passed state).
Apply the BMI formula:
image​

Convert height from cm to m if needed.
STEP 6: Display Result
Show calculated BMI.
Show category based on BMI range:
Underweight, Normal, Overweight, Obese, etc.
STEP 7: Navigation Options
Provide a button to go back to the BMI form to calculate again.
STEP 8: Enhancements
Add styling using CSS or Tailwind.
PROGRAM


app.jsx
```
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
```

app.css


```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  background: linear-gradient(135deg, #dbeafe, #e9d5ff);
  min-height: 100vh;
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.card {
  background: white;
  padding: 40px;
  width: 100%;
  max-width: 420px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.12);
}

h1 {
  color: #6d28d9;
  margin-bottom: 20px;
}

h2 {
  color: #333;
  margin: 15px 0;
}

p {
  color: #666;
  margin: 15px 0;
  line-height: 1.6;
}

form {
  text-align: left;
}

label {
  display: block;
  margin: 15px 0 8px;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 13px;
  border: 2px solid #ddd;
  border-radius: 10px;
  outline: none;
  font-size: 15px;
}

input:focus {
  border-color: #7c3aed;
}

button {
  width: 100%;
  padding: 13px;
  margin-top: 20px;
  border: none;
  border-radius: 10px;
  background: #7c3aed;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #5b21b6;
}

.back {
  background: #64748b;
}

.back:hover {
  background: #475569;
}

.result {
  font-size: 55px;
  font-weight: bold;
  color: #7c3aed;
  margin: 25px 0;
}

.error {
  color: red;
  font-size: 14px;
}

.note {
  background: #f3f0ff;
  padding: 12px;
  border-radius: 10px;
  font-size: 12px;
  text-align: left;
}

@media (max-width: 480px) {
  .card {
    padding: 25px;
  }

  h1 {
    font-size: 25px;
  }
}

```
OUTPUT
![alt text](<Screenshot 2026-12-08 135832-1.png>)
![alt text](<Screenshot 2026-12-08 135938.png>)
![alt text](<Screenshot 2026-12-08 135951.png>)



RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.