function ReceiptRow({ label, value }) {
  return (
    <div className="receipt__row">
      <span className="receipt__label">{label}</span>
      <span className="receipt__leader" />
      <span className="receipt__value">{value || "\u2014"}</span>
    </div>
  );
}

export default function StepReview({ data }) {
  const dobFormatted = data.dob
    ? new Date(data.dob).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <div>
      <div className="receipt">
        <ReceiptRow label="First Name" value={data.firstName} />
        <ReceiptRow label="Last Name" value={data.lastName} />
        <ReceiptRow label="Date of Birth" value={dobFormatted} />
        <ReceiptRow label="Email" value={data.email} />
        <ReceiptRow
          label="Password"
          value={data.password ? "\u2022".repeat(data.password.length) : ""}
        />
      </div>
      <p className="field__label" style={{ marginTop: "18px" }}>
        Confirm the entries above are correct before submitting the dossier.
      </p>
    </div>
  );
}
