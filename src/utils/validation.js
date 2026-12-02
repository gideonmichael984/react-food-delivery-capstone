const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export const validateEmail = (email) => {
  if (!email.trim()) return "Please enter your email address.";
  if (!EMAIL_PATTERN.test(email.trim())) return "Please enter a valid email address.";
  return "";
};