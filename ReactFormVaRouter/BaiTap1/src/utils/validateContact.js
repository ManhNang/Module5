import { REGEX, ERROR_MESSAGES } from "../constants/validation";

export const validateContact = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = ERROR_MESSAGES.REQUIRED;
  }

  if (!values.email.trim()) {
    errors.email = ERROR_MESSAGES.REQUIRED;
  } else if (!REGEX.email.test(values.email)) {
    errors.email = ERROR_MESSAGES.INVALID_EMAIL;
  }

  if (!values.phone.trim()) {
    errors.phone = ERROR_MESSAGES.REQUIRED;
  }

  return errors;
};