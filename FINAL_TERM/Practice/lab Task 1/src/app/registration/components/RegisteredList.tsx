import { Course, MAX_CREDITS } from "../data";

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

// The "Registered courses" panel with Drop buttons and total credits.
export default function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div className="card">
      <h2>Registered Courses</h2>

      {registered.length === 0 ? (
        <p className="empty">No courses registered yet.</p>
      ) : (
        <ul className="registered-list">
          {registered.map((c) => (
            <li key={c.code}>
              <span>
                <b>{c.code}</b> {c.name} ({c.credits} cr)
              </span>
              <button className="btn btn-drop" onClick={() => onDrop(c.code)}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="total">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}
