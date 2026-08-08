import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import FormField from "./FormField";

export default function StepAccountDetails({ register, errors, touchedFields }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div>
      <FormField
        label="Email Address"
        name="email"
        type="email"
        register={register}
        placeholder="ada@example.com"
        autoComplete="email"
        error={errors.email}
        touched={touchedFields.email}
      />
      <FormField
        label="Password"
        name="password"
        type={showPassword ? "text" : "password"}
        register={register}
        placeholder="At least 8 characters"
        autoComplete="new-password"
        error={errors.password}
        touched={touchedFields.password}
        rightAdornment={
          <button
            type="button"
            className="field__toggle"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
      />
      <FormField
        label="Confirm Password"
        name="confirmPassword"
        type={showConfirm ? "text" : "password"}
        register={register}
        placeholder="Re-enter your password"
        autoComplete="new-password"
        error={errors.confirmPassword}
        touched={touchedFields.confirmPassword}
        rightAdornment={
          <button
            type="button"
            className="field__toggle"
            onClick={() => setShowConfirm((v) => !v)}
            aria-label={showConfirm ? "Hide password" : "Show password"}
            aria-pressed={showConfirm}
          >
            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
      />
    </div>
  );
}
