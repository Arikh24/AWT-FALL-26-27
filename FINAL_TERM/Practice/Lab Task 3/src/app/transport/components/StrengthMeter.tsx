export default function StrengthMeter({ password }: { password: string }) {
  if (password === "") return null;

  // 1 point for each rule that passes
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;

  const bar =
    score === 3 ? "w-full bg-green-500" : score === 2 ? "w-2/3 bg-yellow-400" : "w-1/3 bg-red-500";

  return (
    <div className="mt-2 h-2 rounded bg-gray-200">
      <div className={"h-2 rounded " + bar}></div>
    </div>
  );
}
