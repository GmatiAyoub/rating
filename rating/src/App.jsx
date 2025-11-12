import { useState } from "react";
import "./App.css";
export default function App() {
  const [rating, setRating] = useState(0);

  const renderStar = () => {
    return [...Array(5)].map((_, index) => (
      <button
        key={index}
        onClick={() => setRating(index + 1)}
        style={{
          fontSize: "48px",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: index < rating ? "#ffc107" : "#e0e0e0",
          transition: "transform 0.25s ease, color 0.25s ease",
        }}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.15)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        {index < rating ? "★" : "☆"}
      </button>
    ));
  };

  const getMsgRating = () => {
    switch (rating) {
      case 1:
        return "Very Bad";
      case 2:
        return "Bad";
      case 3:
        return "Average";
      case 4:
        return "Good";
      case 5:
        return "Excellent";
      default:
        return "";
    }
  };

  const getRatingColor = () => {
    switch (rating) {
      case 1:
        return "#dc3545";
      case 2:
        return "#fd7e14";
      case 3:
        return "#ffc107";
      case 4:
        return "#20c997";
      case 5:
        return "#198754";
      default:
        return "#444";
    }
  };

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f9f9f9, #edf1f5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "50px 40px",
          borderRadius: "20px",
          boxShadow: "0 15px 35px rgba(0, 0, 0, 0.08)",
          textAlign: "center",
          width: "100%",
          maxWidth: "480px",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        <h1
          style={{
            marginBottom: "25px",
            fontSize: "2rem",
            color: "#212529",
            letterSpacing: "0.5px",
          }}
        >
          Rate Our Product
        </h1>

        <div style={{ marginBottom: "20px" }}>{renderStar()}</div>

        <div
          style={{
            fontSize: "28px",
            fontWeight: "600",
            color: getRatingColor(),
            marginTop: "10px",
          }}
        >
          {getMsgRating()} {rating > 0 && `(${rating}/5)`}
        </div>

        <div
          style={{
            marginTop: "25px",
            fontSize: "18px",
            color: "#555",
            backgroundColor: "#f8f9fa",
            padding: "14px 18px",
            borderRadius: "12px",
            fontWeight: "500",
            lineHeight: "1.4",
          }}
        >
          {rating >= 4
            ? "Thank you for your positive feedback! 💖"
            : rating >= 3
            ? "We appreciate your feedback and will strive to improve. 🙏"
            : rating >= 2
            ? "Minimal effort to improve our product. ⚙️"
            : rating === 1
            ? "We're sorry to hear about your experience. Please let us know how we can do better. 😔"
            : "Select a rating to share your opinion ⭐"}
        </div>
      </div>
    </div>
  );
}
