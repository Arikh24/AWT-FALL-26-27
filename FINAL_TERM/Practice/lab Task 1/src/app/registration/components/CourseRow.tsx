import { Course, MAX_SEATS } from "../data";

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

// One row of the offered-courses table on the Register page.
export default function CourseRow({ course, onTake }: CourseRowProps) {
  const full = course.enrolled >= MAX_SEATS;

  return (
    <tr>
      <td><b>{course.code}</b></td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td>{course.enrolled} / {MAX_SEATS}</td>
      <td>
        {full ? (
          <span className="full">FULL</span>
        ) : (
          <span className="seats-left">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button className="btn" onClick={() => onTake(course.code)}>Take</button>
      </td>
    </tr>
  );
}
