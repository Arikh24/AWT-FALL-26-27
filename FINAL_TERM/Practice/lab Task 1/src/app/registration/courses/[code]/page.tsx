import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

// This page reads the URL (params), so let Next.js render it on each request.
export const instant = false;

// Page 3: Course detail (Server Component)
export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params; // params is a Promise, so we await it

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);
  if (!course) notFound(); // unknown code -> 404 page

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const full = course.enrolled >= MAX_SEATS;

  return (
    <div>
      <p style={{ marginBottom: 16 }}>
        <Link href="/registration/courses" className="link">← Back to courses</Link>
      </p>

      <div className="card">
        <h1>{course.code}: {course.name}</h1>
        <p><b>Credits:</b> {course.credits}</p>
        <p><b>Prerequisite:</b> {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
        <p>
          <b>Seats:</b> {course.enrolled} / {MAX_SEATS}{" "}
          {full ? (
            <span className="full">FULL</span>
          ) : (
            <span className="seats-left">({MAX_SEATS - course.enrolled} seats left)</span>
          )}
        </p>

        <p style={{ marginTop: 16 }}>
          {missing ? (
            <span className="not-eligible">Not eligible: missing {missing}</span>
          ) : (
            <span className="eligible">Eligible</span>
          )}
        </p>
      </div>
    </div>
  );
}
