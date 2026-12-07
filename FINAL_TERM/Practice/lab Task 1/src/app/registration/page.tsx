import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

// Page 1: Home (Server Component)
export default function RegistrationHome() {
  return (
    <div>
      <h1>Welcome, {student.name}!</h1>

      <section className="card">
        <h2>Student Info</h2>
        <p><b>Name:</b> {student.name}</p>
        <p><b>ID:</b> {student.id}</p>
        <p><b>Completed courses:</b> {student.completed.join(", ")}</p>
      </section>

      <section className="card">
        <h2>Registration Rules</h2>
        <ol className="rules">
          <li><b>No duplicate:</b> you cannot take the same course twice.</li>
          <li><b>Prerequisite:</b> you must have passed every prerequisite.</li>
          <li><b>Seat limit:</b> a course can have at most {MAX_SEATS} students.</li>
          <li><b>Credit limit:</b> total credits must be {MAX_CREDITS} or less.</li>
        </ol>
      </section>

      <Link href="/registration/register" className="btn">
        Start Registration
      </Link>
    </div>
  );
}
