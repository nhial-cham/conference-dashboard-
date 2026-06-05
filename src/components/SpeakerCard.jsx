import { useState } from "react";
import "../styles/SpeakerCard.css";

    function SpeakerCard({ speaker }) {
        const [available, setAvailable] = useState(speaker.available);

        const handleToggleAvailability = () => {
            setAvailable((prev) => !prev);
        };

        return (
            <div className="speaker-card">
                <h3>{speaker.name}</h3>

                <p className="speaker-topic"
                >
                    🎤 {speaker.topic}</p>

                <p className="speaker-bio"
                >
                    {speaker.bio}</p>

                <p className="speaker-status">
                    status:{" "}
                    <strong>
                        {available 
                        ? "Available for Q&A" 
                        : "Unavailable"}
                    </strong>
                </p>

                <button
                    className={`speaker-button ${
                        available
                            ? "available-button"
                            : "unavailable-button"
                    }`}
                    onClick={handleToggleAvailability}
                >
                    {available 
                    ? "Unavailable" 
                    : "Available"}
                </button>
            </div>
        );
    }

    export default SpeakerCard;