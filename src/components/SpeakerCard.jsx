import { useState } from "react";
import "../styles/SpeakerCard.css";

function SpeakerCard({ speaker }) {
  const [available, setAvailable] = useState(speaker.available);

  const toggleAvailability = () => {
    setAvailable(!available);
  };

  return (
    <div className="speaker-card">
      <h3>{speaker.name}</h3>

      <p className="speaker-topic">🎤 {speaker.topic}</p>

      <p>{speaker.bio}</p>

      <p className="speaker-status">
        Status:{" "}
        <strong
          className={available ? "status-available" : "status-unavailable"}
        >
          {available ? "✅ Available for Q&A" : "❌ Unavailable"}
        </strong>
      </p>

      <button
        onClick={toggleAvailability}
        className={`speaker-button 
                ${available ? "unavailable-btn" : "available-btn"}`}
      >
        {available ? "Mark Unavailable" : "Mark Available"}
      </button>
    </div>
  );
}

export default SpeakerCard;
