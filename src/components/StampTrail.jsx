const STEP_LABELS = {
  1: "Personal Information",
  2: "Account Details",
  3: "Review & Submit",
};

export default function StampTrail({ step, totalSteps = 3 }) {
  const seals = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <>
      <div className="stamp-trail">
        {seals.map((s, i) => (
          <div key={s} style={{ display: "contents" }}>
            <div
              className={
                "seal " +
                (s < step
                  ? "seal--done"
                  : s === step
                  ? "seal--current"
                  : "seal--upcoming")
              }
              aria-current={s === step ? "step" : undefined}
            >
              {s < step ? "\u2713" : s}
            </div>
            {i < seals.length - 1 && (
              <div
                className={
                  "stamp-trail__thread " +
                  (s < step ? "stamp-trail__thread--done" : "")
                }
              />
            )}
          </div>
        ))}
      </div>
      <p className="step-caption">
        Step {step} of {totalSteps} &mdash; {STEP_LABELS[step]}
      </p>
    </>
  );
}
