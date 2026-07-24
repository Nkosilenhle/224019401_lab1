function ClassCard({ classData, onBook }) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
      }}
    >
      <h3>{classData.name}</h3>

      <p>Trainer: {classData.trainer}</p>

      <p>Available Slots: {classData.slots}</p>

      {classData.slots > 0 ? (
        <button onClick={() => onBook(classData.id)}>
          Book
        </button>
      ) : (
        <p>Fully Booked</p>
      )}
    </div>
  );
}

export default ClassCard;