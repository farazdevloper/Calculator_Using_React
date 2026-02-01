import React, { useState } from "react";

// Main Calculator Component
export default function CalculatorUI() {
  // Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // Calculator display state
  const [display, setDisplay] = useState("");

  // Function to handle button clicks
  const handleButtonClick = (value) => {
    if (value === "=") {
      try {
        // Evaluate expression
        setDisplay(eval(display).toString());
      } catch {
        setDisplay("Error");
      }
    } else if (value === "C") {
      // Clear display
      setDisplay("");
    } else if (value === "⌫") {
      // Remove last character (Backspace)
      setDisplay(display.slice(0, -1));
    } else {
      // Append number/operator
      setDisplay(display + value);
    }
  };

  return (
    // Full screen container with dark/light mode
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        darkMode ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      {/* Calculator Card */}
      <div
        className={`w-full max-w-sm p-4 rounded-2xl shadow-xl ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header: Title + Dark Mode Button */}
        <div className="flex items-center justify-between mb-4">
          <h1
            className={`text-xl font-semibold ${
              darkMode ? "text-white" : "text-gray-800"
            }`}
          >
            Calculator
          </h1>
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-3 py-1 rounded-lg text-sm font-medium cursor-pointer transition ${
              darkMode
                ? "bg-gray-700 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>

        {/* Display */}
        <div
          className={`w-full h-16 mb-4 flex items-center justify-end px-3 rounded-xl text-2xl font-medium ${
            darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-gray-800"
          }`}
        >
          {display || "0"}
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-3">
          {/* First row */}
          {["C", "⌫", "%", "/"].map((btn) => (
            <CalcButton
              key={btn}
              label={btn}
              darkMode={darkMode}
              onClick={handleButtonClick}
            />
          ))}

          {/* Second row */}
          {["7", "8", "9", "*"].map((btn) => (
            <CalcButton
              key={btn}
              label={btn}
              darkMode={darkMode}
              onClick={handleButtonClick}
            />
          ))}

          {/* Third row */}
          {["4", "5", "6", "-"].map((btn) => (
            <CalcButton
              key={btn}
              label={btn}
              darkMode={darkMode}
              onClick={handleButtonClick}
            />
          ))}

          {/* Fourth row */}
          {["1", "2", "3", "+"].map((btn) => (
            <CalcButton
              key={btn}
              label={btn}
              darkMode={darkMode}
              onClick={handleButtonClick}
            />
          ))}

          {/* Fifth row */}
          {["0", ".", "=", ""].map((btn, idx) => (
            // Empty string for last cell to maintain grid alignment
            <CalcButton
              key={btn + idx}
              label={btn}
              darkMode={darkMode}
              onClick={handleButtonClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Reusable Button Component
function CalcButton({ label, darkMode, onClick }) {
  return (
    <button
      onClick={() => onClick(label)}
      className={`h-14 rounded-xl text-lg font-semibold transition active:scale-95 ${
        darkMode
          ? "bg-gray-700 text-white hover:bg-gray-600"
          : "bg-gray-200 text-gray-800 hover:bg-gray-300"
      }`}
    >
      {label}
    </button>
  );
}
