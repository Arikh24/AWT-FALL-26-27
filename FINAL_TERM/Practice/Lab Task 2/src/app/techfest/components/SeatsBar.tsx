export default function SeatsBar({
  booked,
  seats,
}: {
  booked: number;
  seats: number;
}) {
  const percent = Math.round((booked / seats) * 100);
  const isFull = booked >= seats;

  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-gray-600">
        <span>
          {booked} / {seats} booked
        </span>
        <span className={isFull ? "font-semibold text-red-600" : ""}>
          {isFull ? "Full" : `${seats - booked} left`}
        </span>
      </div>
      {/* grey track */}
      <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
        {/* coloured fill: the ONLY inline style (width comes from data) */}
        <div
          className={`h-3 rounded-full ${isFull ? "bg-red-500" : "bg-blue-500"}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
