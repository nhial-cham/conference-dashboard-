function AttendeeCard({ 
    attendee,
    onToggleStatus,
}
) {
    return (
        <div className="card">

            <h3>{attendee.name}</h3>
            <p>{attendee.role}</p>

            <p>
                status:
                {""}
                <strong>
                    {
                        attendeee. registered 
                        ? "Registered" 
                        : "Cancelled"
                    }
                </strong>
            </p>
            <button onClick={() => onToggleStatus(attendee.id)}
                >
                {attendee.registered 
                ? "Cancel Registration" 
                : "Register again"}
            </button>
        </div>
    );
}

export default AttendeeCard;
