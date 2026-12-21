"use client";
import Image from "next/image";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { validate, Values } from "./validate";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";

const empty: Values = {
  name: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirm: "",
  terms: false,
};

// these become the input label, type and id
const textFields = [
  { key: "name", label: "Full Name", type: "text" },
  { key: "studentId", label: "Student ID", type: "text" },
  { key: "email", label: "AIUB Email", type: "email" },
  { key: "mobile", label: "Mobile", type: "tel" },
  { key: "months", label: "Months", type: "number" },
  { key: "password", label: "Password", type: "password" },
  { key: "confirm", label: "Confirm Password", type: "password" },
] as const;

const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];

export default function TransportPage() {
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // calculated on every render, so errors update while typing
  const errors = validate(values);
  const count = Object.keys(errors).length;

  function change(key: keyof Values, value: string | boolean) {
    setValues({ ...values, [key]: value });
  }

  function blur(key: keyof Values) {
    setTouched({ ...touched, [key]: true });
  }

  // show an error only if the field was touched
  function show(key: keyof Values) {
    return touched[key] ? errors[key] : undefined;
  }

  function inputClass(key: keyof Values) {
    const base = "h-[50px] w-full rounded-xl border bg-white px-3.5 text-sm text-[#25334b] outline-none focus:ring-4 focus:ring-[#6577d2]/10 ";
    if (!touched[key]) return base + "border-[#e1e6ef] focus:border-[#8696e7]";
    if (errors[key]) return base + "border-red-500";
    return base + "border-green-500";
  }

  function handleSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setTouched({
      name: true, studentId: true, email: true, mobile: true, route: true,
      slot: true, months: true, password: true, confirm: true, terms: true,
    });
    if (Object.keys(validate(values)).length > 0) return;
    setSuccess(true);
  }

  function reset() {
    setValues(empty);
    setTouched({});
    setSuccess(false);
    setShowPassword(false);
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f4f6fa] px-4 py-8 text-[#172235]">
      {/* background circles from the theme */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-44 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(95,117,255,0.15),transparent_68%)]" />
        <div className="absolute -bottom-72 -right-24 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(43,149,206,0.14),transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-center gap-3">
          <Image src="/fst.png" alt="FST logo" width={48} height={48} className="size-12 rounded-xl bg-white p-1 object-contain shadow-sm" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">AIUB Transport Pass</h1>
            <p className="text-sm text-[#68758b]">Apply for a monthly bus pass</p>
          </div>
        </div>

        {success ? (
          <PassCard values={values} onReset={reset} />
        ) : (
          <form onSubmit={handleSubmit} noValidate className="rounded-[28px] border border-white/90 bg-white/90 p-7 shadow-[0_30px_90px_-42px_rgba(31,48,83,0.3)] sm:p-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {textFields.map((f) => (
                <FormField key={f.key} id={f.key} label={f.label} error={show(f.key)}>
                  <div className="relative">
                    <input
                      id={f.key}
                      type={f.key === "password" && showPassword ? "text" : f.type}
                      value={values[f.key]}
                      onChange={(e) => change(f.key, e.target.value)}
                      onBlur={() => blur(f.key)}
                      className={inputClass(f.key)}
                    />
                    {f.key === "password" && (
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-4 text-[#8995aa]"
                      >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    )}
                  </div>
                  {f.key === "password" && <StrengthMeter password={values.password} />}
                </FormField>
              ))}

              <FormField id="route" label="Route" error={show("route")}>
                <select
                  id="route"
                  value={values.route}
                  onChange={(e) => change("route", e.target.value)}
                  onBlur={() => blur("route")}
                  className={inputClass("route")}
                >
                  <option value="">Choose a route</option>
                  {routes.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Pickup Slot" error={show("slot")}>
                <div className="flex flex-wrap gap-4 py-2 text-gray-800">
                  {slots.map((s) => (
                    <label key={s} className="flex items-center gap-1">
                      <input
                        type="radio"
                        name="slot"
                        checked={values.slot === s}
                        onChange={() => change("slot", s)}
                        onBlur={() => blur("slot")}
                      />
                      {s}
                    </label>
                  ))}
                </div>
              </FormField>
            </div>

            <div className="mt-4">
              <label className="flex items-center gap-2 text-gray-800">
                <input
                  type="checkbox"
                  checked={values.terms}
                  onChange={(e) => change("terms", e.target.checked)}
                  onBlur={() => blur("terms")}
                />
                I accept the transport rules
              </label>
              {show("terms") && <p className="mt-1 text-sm text-red-600">{show("terms")}</p>}
            </div>

            {count > 0 && (
              <p className="mt-4 text-sm text-amber-700">
                {count} {count === 1 ? "field needs" : "fields need"} attention
              </p>
            )}

            <button
              type="submit"
              disabled={count > 0}
              className="mt-2 w-full rounded-xl bg-[#4b62c6] h-[50px] text-sm font-semibold text-white hover:bg-[#3d52ad] disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              Apply
            </button>
          </form>
        )}
      </div>
    </main>
  );
}