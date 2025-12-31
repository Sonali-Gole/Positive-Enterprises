import { useNavigate } from "react-router-dom";
import "./BackButton.css";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      className="back-btn"
      onClick={() => navigate(-1)}
      aria-label="Go Back"
    >
      ←
    </button>
  );
};

export default BackButton;
