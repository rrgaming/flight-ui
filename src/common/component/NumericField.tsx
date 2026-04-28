import { TextField, TextFieldProps } from "@mui/material";

type NumericFieldProps = TextFieldProps & {
  isPositiveOnly?: boolean;
  isDecimal?: boolean;
  onValueChange: (value: string) => void;
};

const NumericField = ({
  isPositiveOnly = false,
  isDecimal = false,
  onValueChange,
  ...props
}: NumericFieldProps) => {
  return (
    <TextField
      {...props}
      type="number"
      slotProps={{
        htmlInput: {
          min: isPositiveOnly ? 0 : undefined,
          step: isDecimal ? "0.01" : 1,
        },
      }}
      onKeyDown={(e) => {
        // block invalid characters
        if (isPositiveOnly && e.key === "-") e.preventDefault();

        if (!isDecimal && e.key === ".") e.preventDefault();

        if (e.key === "e" || e.key === "E") e.preventDefault();
      }}
      onChange={(e) => {
        const value = e.target.value;

        // allow clearing input
        if (value === "") {
          onValueChange("");
          return;
        }

        const num = Number(value);

        // validation logic
        if (isPositiveOnly && num < 0) return;

        if (!isDecimal && !Number.isInteger(num)) return;

        onValueChange(value);
      }}
    />
  );
};

export default NumericField;