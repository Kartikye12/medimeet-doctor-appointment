// Shared package definitions — used by both client and server
// Keep in sync with actions/purchase.js PACKAGES

export const PACKAGES = {
  basic: {
    id: "basic",
    name: "Basic",
    price: 199,
    credits: 1,
    description: "For occasional consultations",
    features: [
      "1 Doctor Consultation",
      "Online Appointment Booking",
      "Appointment History",
      "Email Support",
    ],
    recommended: false,
  },
  standard: {
    id: "standard",
    name: "Standard",
    price: 499,
    credits: 3,
    description: "For regular healthcare needs",
    features: [
      "3 Doctor Consultations",
      "Priority Appointment Booking",
      "Appointment History",
      "Digital Prescriptions",
      "Priority Support",
    ],
    recommended: true,
  },
  premium: {
    id: "premium",
    name: "Premium",
    price: 999,
    credits: 7,
    description: "For complete healthcare support",
    features: [
      "7 Doctor Consultations",
      "Priority Doctor Access",
      "Appointment History",
      "Digital Prescriptions",
      "Dedicated Support",
      "Health Reports",
    ],
    recommended: false,
  },
};
