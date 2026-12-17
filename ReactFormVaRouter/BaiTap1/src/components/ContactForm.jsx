import React from "react";
import { Formik } from "formik";
import FormField from "./FormField";
import { validateContact } from "../utils/validateContact";

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
};

const FORM_FIELDS = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "text" },
];

export default function ContactForm() {
  const handleSubmit = (values, { resetForm }) => {
    alert("Add contact successfully!!!");
    resetForm();
  };

  return (
    <div className="form-container">
      <h1>Contact form</h1>
      <Formik
        initialValues={INITIAL_VALUES}
        validate={validateContact}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
        }) => (
          <form onSubmit={handleSubmit} noValidate>
            {FORM_FIELDS.map((field) => (
              <FormField
                key={field.name}
                label={field.label}
                name={field.name}
                type={field.type}
                value={values[field.name]}
                error={errors[field.name]}
                touched={touched[field.name]}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            ))}
            <button type="submit">Submit</button>
          </form>
        )}
      </Formik>
    </div>
  );
}