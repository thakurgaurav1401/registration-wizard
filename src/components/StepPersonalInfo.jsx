import FormField from "./FormField";

export default function StepPersonalInfo({ register, errors, touchedFields }) {
  return (
    <div>
      <div className="two-col">
        <FormField
          label="First Name"
          name="firstName"
          register={register}
          placeholder="Rahul"
          autoComplete="given-name"
          error={errors.firstName}
          touched={touchedFields.firstName}
        />
        <FormField
          label="Last Name"
          name="lastName"
          register={register}
          placeholder="Singh"
          autoComplete="family-name"
          error={errors.lastName}
          touched={touchedFields.lastName}
        />
      </div>
      <FormField
        label="Date of Birth"
        name="dob"
        type="date"
        register={register}
        autoComplete="bday"
        error={errors.dob}
        touched={touchedFields.dob}
      />
    </div>
  );
}
