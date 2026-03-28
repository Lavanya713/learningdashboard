export const validateLogin = (register, password) => {
  const errors = {};

  if (!register) {
    errors.register = "Register number required";
  }

  if (!password) {
    errors.password = "Password required";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  return errors;
};