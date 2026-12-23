export function isValidEmail(email) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone) {
  if (!phone) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateEnrollmentForm(values) {
  const errors = {};
  if (!values.studentName?.trim()) {
    errors.studentName = 'Student full name is required.';
  }
  if (!values.studentAge?.trim()) {
    errors.studentAge = 'Student age is required.';
  } else {
    const ageNum = Number(values.studentAge);
    if (Number.isNaN(ageNum) || ageNum < 3 || ageNum > 18) {
      errors.studentAge = 'Please enter a valid age between 3 and 18.';
    }
  }
  if (!values.parentName?.trim()) {
    errors.parentName = 'Parent/Guardian name is required.';
  }
  if (!values.phone?.trim()) {
    errors.phone = 'Contact phone number is required.';
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }
  if (!values.email?.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.program?.trim()) {
    errors.program = 'Please select a program.';
  }
  if (!values.acceptTerms) {
    errors.acceptTerms = 'Please accept the terms and conditions.';
  }
  return errors;
}

export function validateContactForm(values) {
  const errors = {};
  if (!values.name?.trim()) {
    errors.name = 'Your name is required.';
  }
  if (!values.email?.trim()) {
    errors.email = 'Your email is required.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.message?.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  if (!values.acceptTerms) {
    errors.acceptTerms = 'Please accept the terms and conditions.';
  }
  return errors;
}
