// Component/Question.js
import React, { useContext } from "react";
import { QuizContext } from "../Context/QuizContext";
export default function Question({ questionData, handleNext, isNextDisabled }) {
  const { currentIndex, selectedOptions, handleOptionSelect } = useContext(QuizContext);
  
  const selectedOption = selectedOptions[currentIndex];

  return (
    <div
      style={{
        backgroundColor: "#f8f9fa",
        borderRadius: "12px",
        padding: "24px",
        maxWidth: "500px",
        margin: "40px auto",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h2 style={{ color: "#333", marginBottom: "20px" }}>
        {questionData.question}
      </h2>

      <div>
        {questionData.options.map((option, index) => (
          <label
            key={index}
            style={{
              display: "block",
              backgroundColor: selectedOption === option ? "#007bff" : "#fff",
              color: selectedOption === option ? "#fff" : "#333",
              padding: "10px 15px",
              margin: "8px 0",
              borderRadius: "8px",
              border: "1px solid #ddd",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onClick={() => handleOptionSelect(currentIndex, option)}
          >
            <input
              type="radio"
              name="option"
              value={option}
              checked={selectedOption === option}
              onChange={() => handleOptionSelect(currentIndex, option)}
              style={{ marginRight: "10px" }}
            />
            {option}
          </label>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={isNextDisabled}
        style={{
          marginTop: "20px",
          width: "100%",
          padding: "12px",
          backgroundColor: isNextDisabled ? "#6c757d" : "#28a745",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: isNextDisabled ? "not-allowed" : "pointer",
          fontSize: "16px",
          fontWeight: "bold",
          opacity: isNextDisabled ? 0.7 : 1,
        }}
      >
        {isNextDisabled ? "Please select an option" : "Next Question →"}
      </button>
    </div>
  );
}