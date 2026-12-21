import type { Values } from "../validate";

type Props = {
  values: Values;
  onReset: () => void;
};

export default function PassCard({ values, onReset }: Props) {
  const fee = 1500 * Number(values.months);

  return (
    <div className="space-y-3 rounded-[28px] border-2 border-green-500 bg-white/90 p-7 text-[#25334b] shadow-[0_30px_90px_-42px_rgba(31,48,83,0.3)] sm:p-10">
      <h2 className="text-xl font-bold text-green-700">Application successful</h2>
      <p>Name: {values.name}</p>
      <p>Student ID: {values.studentId}</p>
      <p>Route: {values.route}</p>
      <p>Pickup slot: {values.slot}</p>
      <p>Months: {values.months}</p>
      <p className="text-lg font-bold">Total fee: {fee} Tk</p>
      <button onClick={onReset} className="h-[50px] w-full rounded-xl bg-[#4b62c6] text-sm font-semibold text-white hover:bg-[#3d52ad]">
        Apply again
      </button>
    </div>
  );
}
