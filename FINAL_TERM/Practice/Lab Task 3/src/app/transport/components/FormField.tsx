type Props = {
  label: string;
  id?: string;
  error?: string;
  children: React.ReactNode; // the input, select or radios
};

export default function FormField({ label, id, error, children }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] font-medium text-[#33425a]">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
}
