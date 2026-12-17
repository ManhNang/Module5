import { ERROR_MESSAGES } from "../constants/validation";

export const validateBook = (values) => {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = ERROR_MESSAGES.REQUIRED;
  }

  if (values.number === "" || values.number === null) {
    errors.number = ERROR_MESSAGES.REQUIRED;
  } else if (isNaN(Number(values.number))) {
    errors.number = ERROR_MESSAGES.INVALID_NUMBER;
  }

  return errors;
};