import { BeautyService, ServiceCategoryId, SERVICES } from "../data/salonData";

export interface AppointmentFormValues {
  fullName: string;
  phone: string;
  email: string;
  categoryId: ServiceCategoryId | "";
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export type AppointmentFormErrors = Partial<Record<keyof AppointmentFormValues, string>>;

export function filterServicesByCategory(
  services: BeautyService[],
  categoryId: ServiceCategoryId | "all"
): BeautyService[] {
  if (categoryId === "all") return services;
  return services.filter((item) => item.categoryId === categoryId);
}

export function normalizeIndianPhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function validateAppointmentForm(
  values: AppointmentFormValues,
  todayIso: string
): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Name should be at least 2 characters.";
  }

  const trimmedPhone = values.phone.trim();
  const normalizedPhone = normalizeIndianPhoneDigits(trimmedPhone);
  if (!trimmedPhone) {
    errors.phone = "Please enter a contact phone number.";
  } else if (normalizedPhone.length < 10 || normalizedPhone.length > 13) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address or leave this field blank.";
    }
  }

  if (!values.categoryId) {
    errors.categoryId = "Please choose a service category.";
  }

  if (!values.serviceId) {
    errors.serviceId = "Please select a specific service.";
  } else if (values.categoryId) {
    const matchingService = SERVICES.find(
      (s) => s.id === values.serviceId && s.categoryId === values.categoryId
    );
    if (!matchingService) {
      errors.serviceId = "Please choose a service matching the selected category.";
    }
  }

  if (!values.preferredDate) {
    errors.preferredDate = "Please select a preferred date.";
  } else if (values.preferredDate < todayIso) {
    errors.preferredDate = "Please choose today or an upcoming date.";
  }

  if (!values.preferredTime) {
    errors.preferredTime = "Please choose a preferred time slot.";
  }

  return errors;
}

export function hasValidationErrors(errors: AppointmentFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatWhatsAppEnquiryPreview(values: AppointmentFormValues): string {
  const service = SERVICES.find((s) => s.id === values.serviceId);
  const serviceText = service
    ? `${service.name} (${service.samplePrice} sample)`
    : "a beauty service";
  const nameText = values.fullName.trim() || "Guest";
  const dateText = values.preferredDate || "an upcoming date";
  const timeText = values.preferredTime || "a convenient time";
  const notes = values.message.trim() ? ` Notes: ${values.message.trim()}` : "";

  return `Hello Glow & Grace Beauty Studio, my name is ${nameText}. I would like to enquire about ${serviceText} for ${dateText} around ${timeText}.${notes}`;
}
