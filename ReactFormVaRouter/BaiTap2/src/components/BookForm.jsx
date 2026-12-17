import React from "react";
import { Formik } from "formik";
import FormField from "./FormField";
import { validateBook } from "../utils/validateBook";

const INITIAL_VALUES = {
  title: "",
  number: "",
};

const FORM_FIELDS = [
  { name: "title", label: "Tiêu đề", type: "text" },
  { name: "number", label: "Số lượng", type: "number" },
];

export default function BookForm({ selectedBook, onSave }) {
  const handleSubmit = (values, { resetForm }) => {
    onSave({
      title: values.title.trim(),
      number: Number(values.number),
    });
    resetForm();
  };

  return (
    <Formik
      initialValues={selectedBook || INITIAL_VALUES}
      enableReinitialize
      validate={validateBook}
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
  );
}