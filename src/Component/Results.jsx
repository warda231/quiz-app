import React from "react";

export default function Results({ score, totalQuestions, onRestart }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #74ABE2, #5563DE)",
        color: "#fff",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          padding: "40px 60px",
          borderRadius: "20px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2.2rem", marginBottom: "15px" }}>
          🎉 Congratulations!
        </h1>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "25px" }}>
          Quiz Completed
        </h2>
        <p
          style={{
            fontSize: "1.3rem",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          Results: {score}/{totalQuestions}
        </p>
        <button
          onClick={onRestart}
          style={{
            backgroundColor: "#fff",
            color: "#5563DE",
            border: "none",
            padding: "12px 25px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#f0f0f0")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#fff")}
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
}
