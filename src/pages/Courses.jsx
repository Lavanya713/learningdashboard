import CourseCard from "../components/CourseCard";

export default function Courses() {
  const courses = [
    {
      id: 1,
      subject: "Front End Development Frameworks and UI Engineering",
      faculty: "Dr. Deepak V",
    },
    {
      id: 2,
      subject: "Fundamentals of Web Development",
      faculty: "Dr. Deepak V",
    },
    {
      id: 3,
      subject: "Data Structures and Algorithms",
      faculty: "Dr. Sandeepkumar Sornapudi",
    },
    {
      id: 4,
      subject: "Digital Design & Computer Architecture",
      faculty: "Dr. Bukya Balaji",
    },
    {
      id: 5,
      subject: "Mathematics for AI",
      faculty: "Dr. Sridhar Wuriti",
    },
    {
      id: 6,
      subject: "Communication Skills for Engineers",
      faculty: "Dr. Munagala Madhu Sudhan Rao",
    },
  ];

  return (
    <div className="page">
      <h2 className="page-title">My Courses</h2>

      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            subject={course.subject}
            faculty={course.faculty}
          />
        ))}
      </div>
    </div>
  );
}