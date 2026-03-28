export default function CourseCard({ subject, faculty }) {
  return (
    <div className="course-card">
      <h3>{subject}</h3>
      <p><strong>Faculty:</strong> {faculty}</p>
    </div>
  );
}