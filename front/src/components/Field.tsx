import { type FieldError } from "react-hook-form";

type TextFieldProps = {
  label: string;
  error?: FieldError;
  children: React.ReactNode;
};

export default function Field({ label, error, children }: TextFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-gray-800">{label}</span>
      {children}
      {error && <span className="text-xs text-red-600">{error.message}</span>}
    </label>
  );
}
