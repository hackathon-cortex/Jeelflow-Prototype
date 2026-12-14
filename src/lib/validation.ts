import { CustomerDetails } from "@/types";

export type CustomerFieldErrors = Partial<Record<keyof CustomerDetails, string>>;

export function validateCustomerDetails(
  input: Partial<CustomerDetails>
): { valid: boolean; errors: CustomerFieldErrors; normalized: CustomerDetails } {
  const errors: CustomerFieldErrors = {};

  const fullName = (input.fullName ?? "").trim();
  const email = (input.email ?? "").trim();
  const phone = (input.phone ?? "").replace(/[\s-]/g, "").trim();
  const companyName = (input.companyName ?? "").trim();
  const address = (input.address ?? "").trim();
  const city = (input.city ?? "").trim();
  const state = (input.state ?? "").trim();
  const pinCode = (input.pinCode ?? "").trim();

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  // Accept 10-digit Indian numbers with optional +91 prefix
  const normalizedPhone = phone.replace(/^\+91/, "");
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }

  if (address.length < 6) {
    errors.address = "Please enter a complete billing/dispatch street address.";
  }

  if (city.length < 2) {
    errors.city = "Please enter your city or town.";
  }

  if (state.length < 2) {
    errors.state = "Please select or enter your state.";
  }

  if (!/^\d{6}$/.test(pinCode)) {
    errors.pinCode = "Please enter a valid 6-digit PIN code.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalized: {
      fullName,
      email,
      phone: normalizedPhone,
      companyName: companyName || undefined,
      address,
      city,
      state,
      pinCode,
    },
  };
}
