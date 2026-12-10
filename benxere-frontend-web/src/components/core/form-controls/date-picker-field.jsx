import { CalendarDays } from "lucide-react";
import { useMemo } from "react";
import { useField, useFormikContext } from "formik";
import Typography from "../typography";

const parseBackendDate = (value) => {
  if (!value || typeof value !== "string") {
    return "";
  }

  if (value.includes("-") && value.split("-")[0]?.length === 4) {
    return value;
  }

  const [day, month, year] = value.split("-");
  if (!day || !month || !year) {
    return "";
  }

  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

const formatForBackend = (value) => {
  if (!value) {
    return "";
  }

  const [year, month, day] = value.split("-");
  return `${day}-${month}-${year}`;
};

const DatePickerField = ({ label, name, placeholder, className = "" }) => {
  const [field, meta] = useField(name);
  const { setFieldValue } = useFormikContext();
  const isError = meta.touched && meta.error;

  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);
  const inputValue = parseBackendDate(field.value);

  return (
    <div className={className}>
      {label ? (
        <label htmlFor={name} className="mb-2 block text-sm font-semibold text-secondary-700">
          {label}
        </label>
      ) : null}

      <div className="field-shell relative">
        <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary-500" />
        <input
          id={name}
          type="date"
          min={minDate}
          value={inputValue}
          onChange={(event) => setFieldValue(name, formatForBackend(event.target.value))}
          className="w-full bg-transparent pl-9 text-sm font-semibold text-secondary-900 outline-none"
          aria-invalid={isError ? "true" : "false"}
          aria-label={label || placeholder || "Chon ngay"}
        />
      </div>

      {isError ? (
        <Typography className="mt-1 text-sm text-red-500">
          {meta.error}
        </Typography>
      ) : null}
    </div>
  );
};

export default DatePickerField;
