import ClassCard from "./ClassCard";

function ClassList({ classes, onBook }) {
  return (
    <div>
      {classes.map((gymClass) => (
        <ClassCard
          key={gymClass.id}
          classData={gymClass}
          onBook={onBook}
        />
      ))}
    </div>
  );
}

export default ClassList;