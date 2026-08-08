import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { wizardSchema, STEP_FIELDS } from "./schema";
import StampTrail from "./components/StampTrail";
import StepPersonalInfo from "./components/StepPersonalInfo";
import StepAccountDetails from "./components/StepAccountDetails";
import StepReview from "./components/StepReview";
import "./App.css";

const TOTAL_STEPS = 3;

export default function App() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(wizardSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      dob: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const watchedValues = watch();

  // A step is "clear" (Next enabled) once every field it owns is filled
  // and carries no validation error — this is what react-hook-form's
  // onChange-mode formState.errors gives us in real time.
  const stepFields = STEP_FIELDS[step] || [];
  const isStepClear = stepFields.every((field) => {
    const value = watchedValues[field];
    return value !== undefined && value !== "" && !errors[field];
  });

  const goNext = async () => {
    const valid = await trigger(stepFields);
    if (valid) setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  const onSubmit = (data) => {
    // eslint-disable-next-line no-console
    console.log("Registration payload:", data);
    setSubmitted(true);
  };

  const startOver = () => {
    setSubmitted(false);
    setStep(1);
    window.location.reload();
  };

  if (submitted) {
    const submittedName = watchedValues.firstName || "Applicant";
    return (
      <div className="dossier">
        <div className="dossier__tab">FILE No. 00{Math.floor(Math.random() * 9) + 1}</div>
        <div className="approval">
          <div className="approval__seal">
            <span className="approval__seal-text">APPROVED</span>
          </div>
          <h1 className="approval__title">Dossier accepted, {submittedName}.</h1>
          <p className="approval__body">
            The registration payload has been logged to the console and the
            application is now on file. No further action is required.
          </p>
          <button type="button" className="btn btn--primary" onClick={startOver}>
            File Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="dossier" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="dossier__tab">FILE No. 0142</div>

      <div className="dossier__header">
        <p className="dossier__eyebrow">New Applicant &middot; Intake Form</p>
        <h1 className="dossier__title">Registration Dossier</h1>
      </div>

      <StampTrail step={step} totalSteps={TOTAL_STEPS} />

      {step === 1 && (
        <StepPersonalInfo
          register={register}
          errors={errors}
          touchedFields={touchedFields}
        />
      )}
      {step === 2 && (
        <StepAccountDetails
          register={register}
          errors={errors}
          touchedFields={touchedFields}
        />
      )}
      {step === 3 && <StepReview data={watchedValues} />}

      <div className="dossier__nav">
        {step > 1 ? (
          <button type="button" className="btn btn--ghost" onClick={goBack}>
            &larr; Back
          </button>
        ) : (
          <span className="btn btn--spacer">&larr; Back</span>
        )}

        {step < TOTAL_STEPS ? (
          <button
            type="button"
            className="btn btn--primary"
            onClick={goNext}
            disabled={!isStepClear}
          >
            Next &rarr;
          </button>
        ) : (
          <button type="submit" className="btn btn--primary">
            Submit Dossier
          </button>
        )}
      </div>
    </form>
  );
}
