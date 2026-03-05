// 1. STRONGER REGEX PATTERNS
// Stricter email validation
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// Restrict phone to digits only (7-20 digits)
const phoneRegex = /^\d{7,20}$/;
// Allows Unicode letters (including accents) and spaces
const nameRegex = /^[\p{L}\s]+$/u;
// Subject limited to letters and spaces only
const subjectRegex = /^[\p{L}\s]+$/u;
// Detects HTML tags to prevent Cross-Site Scripting (XSS)
const htmlTagRegex = /<[^>]*>/g;

// 2. HELPER FUNCTIONS
const isFilled = (value) => typeof value === "string" && value.trim().length > 0;
const isWithinLength = (value, min, max) => value.trim().length >= min && value.trim().length <= max;
const hasHTML = (value) => htmlTagRegex.test(value);

export const validateLeadForm = (data) => {
  // Safely fallback to empty strings in case data is undefined/null
  const name = data?.name || "";
  const email = data?.email || "";
  const phone = data?.phone || "";
  const message = data?.message || "";

  const errors = {};

  // --- NAME VALIDATION ---
  if (!isFilled(name)) {
    errors.name = "Please enter your name.";
  } else if (!isWithinLength(name, 2, 50)) {
    errors.name = "Name must be between 2 and 50 characters.";
  } else if (!nameRegex.test(name.trim())) {
    errors.name = "Name contains invalid characters. Use letters only.";
  }

  // --- EMAIL VALIDATION ---
  if (!isFilled(email)) {
    errors.email = "Please enter your email.";
  } else if (!isWithinLength(email, 5, 100)) {
    errors.email = "Email is too long.";
  } else if (!emailRegex.test(email.trim())) {
    errors.email = "Please provide a valid email address.";
  }

  // --- PHONE VALIDATION ---
  if (!isFilled(phone)) {
    errors.phone = "Please enter your phone number.";
  } else if (!phoneRegex.test(phone.trim())) {
    errors.phone = "Please enter a valid phone number (7-20 digits).";
  }

  // --- MESSAGE VALIDATION ---
  if (!isFilled(message)) {
    errors.message = "Tell us how we can help.";
  } else if (!isWithinLength(message, 10, 2000)) {
    errors.message = "Message must be between 10 and 2000 characters.";
  } else if (hasHTML(message)) {
    errors.message = "HTML tags and scripts are not allowed.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateContactCardForm = (data) => {
  // Get base form validations
  const base = validateLeadForm(data);
  const errors = { ...base.errors };
  
  const subject = data?.subject || "";

  // --- SUBJECT VALIDATION ---
  if (!isFilled(subject)) {
    errors.subject = "Please provide a subject for your message.";
  } else if (!isWithinLength(subject, 3, 100)) {
    errors.subject = "Subject must be between 3 and 100 characters.";
  } else if (hasHTML(subject)) {
    errors.subject = "HTML tags are not allowed in the subject.";
  } else if (!subjectRegex.test(subject.trim())) {
    errors.subject = "Subject can only contain letters and spaces.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
