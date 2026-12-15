import test from "node:test";
import assert from "node:assert/strict";
import {
  filterServicesByCategory,
  formatWhatsAppEnquiryPreview,
  hasValidationErrors,
  normalizeIndianPhoneDigits,
  validateAppointmentForm,
} from "./bookingValidation";
import { SERVICES } from "../data/salonData";

test("filterServicesByCategory returns all services or matching category items", () => {
  assert.equal(filterServicesByCategory(SERVICES, "all").length, 15);
  assert.equal(filterServicesByCategory(SERVICES, "haircare").length, 4);
  assert.equal(filterServicesByCategory(SERVICES, "skincare").length, 4);
  assert.equal(filterServicesByCategory(SERVICES, "makeup").length, 3);
  assert.equal(filterServicesByCategory(SERVICES, "nail-beauty").length, 4);
});

test("normalizeIndianPhoneDigits handles +91 prefix, spaces and leading zero", () => {
  assert.equal(normalizeIndianPhoneDigits("+91 98765 43210"), "9876543210");
  assert.equal(normalizeIndianPhoneDigits("09876543210"), "9876543210");
  assert.equal(normalizeIndianPhoneDigits("98765-43210"), "9876543210");
});

test("validateAppointmentForm flags missing required fields and invalid email/date", () => {
  const errors = validateAppointmentForm(
    {
      fullName: "",
      phone: "123",
      email: "not-an-email",
      categoryId: "",
      serviceId: "",
      preferredDate: "2026-01-01",
      preferredTime: "",
      message: "",
    },
    "2026-12-12"
  );

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.categoryId);
  assert.ok(errors.serviceId);
  assert.ok(errors.preferredDate);
  assert.ok(errors.preferredTime);
});

test("validateAppointmentForm passes for valid submission with optional empty email", () => {
  const errors = validateAppointmentForm(
    {
      fullName: "Priya Sharma",
      phone: "+91 98765 43210",
      email: "",
      categoryId: "makeup",
      serviceId: "bridal-makeup",
      preferredDate: "2026-12-20",
      preferredTime: "11:00 AM",
      message: "Morning bridal slot enquiry",
    },
    "2026-12-12"
  );

  assert.equal(hasValidationErrors(errors), false);
});

test("formatWhatsAppEnquiryPreview includes service name and date cleanly", () => {
  const preview = formatWhatsAppEnquiryPreview({
    fullName: "Neha Rao",
    phone: "9876543210",
    email: "",
    categoryId: "skincare",
    serviceId: "hydrating-facial",
    preferredDate: "2026-12-22",
    preferredTime: "03:00 PM",
    message: "Sensitive skin",
  });

  assert.match(preview, /Neha Rao/);
  assert.match(preview, /Hydrating Facial/);
  assert.match(preview, /2026-12-22/);
  assert.match(preview, /Sensitive skin/);
});
