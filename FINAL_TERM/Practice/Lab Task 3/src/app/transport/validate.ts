export type Values = {
  name: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirm: string;
  terms: boolean;
};

// Partial means every field is optional (like name?: string)
export type Errors = Partial<Record<keyof Values, string>>;

export function validate(v: Values): Errors {
  const e: Errors = {};

  if (v.name.trim().length < 3 || !/^[A-Za-z ]+$/.test(v.name)) {
    e.name = "Enter your full name (letters only)";
  }
  if (!/^\d{2}-\d{5}-\d$/.test(v.studentId)) {
    e.studentId = "ID must look like 23-51234-1";
  }
  if (!/^[^\s@]+@student\.aiub\.edu$/i.test(v.email)) {
    e.email = "Use your AIUB student email";
  }
  if (!/^01[3-9]\d{8}$/.test(v.mobile)) {
    e.mobile = "Enter a valid BD mobile number";
  }
  if (v.route === "") {
    e.route = "Select a route";
  }
  if (v.slot === "") {
    e.slot = "Choose a pickup slot";
  }
  if (!/^[1-6]$/.test(v.months)) {
    e.months = "Months must be 1 to 6";
  }
  if (v.password.length < 8 || !/[A-Z]/.test(v.password) || !/\d/.test(v.password)) {
    e.password = "Weak password";
  }
  if (v.confirm === "" || v.confirm !== v.password) {
    e.confirm = "Passwords do not match";
  }
  if (!v.terms) {
    e.terms = "You must accept the transport rules";
  }

  return e;
}