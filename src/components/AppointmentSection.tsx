import { FormEvent, useEffect, useState } from "react";
import { Calendar, CheckCircle2, Info, MessageCircle, X } from "lucide-react";
import {
  CONTACT_PLACEHOLDERS,
  SERVICE_CATEGORIES,
  ServiceCategoryId,
  SERVICES,
  TIME_SLOTS,
} from "../data/salonData";
import {
  AppointmentFormErrors,
  AppointmentFormValues,
  formatWhatsAppEnquiryPreview,
  hasValidationErrors,
  validateAppointmentForm,
} from "../utils/bookingValidation";

interface AppointmentSectionProps {
  preselectedCategory: ServiceCategoryId | "";
  preselectedServiceId: string;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function AppointmentSection({
  preselectedCategory,
  preselectedServiceId,
}: AppointmentSectionProps) {
  const todayIso = getTodayIso();

  const [values, setValues] = useState<AppointmentFormValues>({
    fullName: "",
    phone: "",
    email: "",
    categoryId: preselectedCategory,
    serviceId: preselectedServiceId,
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<AppointmentFormValues | null>(null);
  const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);

  useEffect(() => {
    if (preselectedCategory || preselectedServiceId) {
      setValues((prev) => ({
        ...prev,
        categoryId: preselectedCategory || prev.categoryId,
        serviceId: preselectedServiceId || prev.serviceId,
      }));
      setSubmittedRequest(null);
      setErrors((prev) => ({
        ...prev,
        categoryId: undefined,
        serviceId: undefined,
      }));
    }
  }, [preselectedCategory, preselectedServiceId]);

  const availableServices = values.categoryId
    ? SERVICES.filter((service) => service.categoryId === values.categoryId)
    : [];

  const handleFieldChange = <K extends keyof AppointmentFormValues>(
    field: K,
    value: AppointmentFormValues[K]
  ) => {
    setValues((prev) => {
      if (field === "categoryId") {
        const nextCat = value as ServiceCategoryId | "";
        const matchingServices = SERVICES.filter((s) => s.categoryId === nextCat);
        const keepService = matchingServices.some((s) => s.id === prev.serviceId);
        return {
          ...prev,
          categoryId: nextCat,
          serviceId: keepService ? prev.serviceId : "",
        };
      }
      return { ...prev, [field]: value };
    });

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
      ...(field === "categoryId" ? { serviceId: undefined } : {}),
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateAppointmentForm(values, todayIso);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    setSubmittedRequest({ ...values });
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setValues({
      fullName: "",
      phone: "",
      email: "",
      categoryId: "",
      serviceId: "",
      preferredDate: "",
      preferredTime: "",
      message: "",
    });
    setErrors({});
  };

  const submittedService = submittedRequest
    ? SERVICES.find((s) => s.id === submittedRequest.serviceId)
    : undefined;
  const submittedCategory = submittedRequest
    ? SERVICE_CATEGORIES.find((c) => c.id === submittedRequest.categoryId)
    : undefined;

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="border-b border-[#E6DBD2] bg-[#F7F1EA]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context & WhatsApp Placeholder Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              Appointment Enquiry
            </p>
            <h2
              id="appointment-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#292526] sm:text-4xl"
            >
              Let&apos;s Plan Your Beauty Appointment.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C5456]">
              Share your preferred service, date and time below. In a live salon deployment,
              this enquiry flows directly to the front desk for slot confirmation.
            </p>

            {/* Clear Demo Disclosure Card */}
            <div className="mt-7 rounded-sm border border-[#E6DBD2] bg-white p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B626C]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#292526]">
                    Demonstration Booking Notice
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C5456]">
                    This website is a portfolio concept by Digital Growth Studio. No real
                    booking calendar, SMS confirmation or payment system is connected.
                    Submitting this form displays a demonstration summary only.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Enquiry Placeholder Option */}
            <div className="mt-5 rounded-sm border border-[#E6DBD2] bg-[#F0DEDE]/45 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                Prefer Messaging?
              </p>
              <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#292526]">
                WhatsApp Enquiry Option
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C5456]">
                Preview how guests can start a pre-filled WhatsApp enquiry once a real studio
                number is configured.
              </p>
              <p className="mt-2 text-xs font-medium text-[#5C5456] tabular-nums">
                Demo Number: {CONTACT_PLACEHOLDERS.whatsappDisplay}
              </p>
              <button
                type="button"
                onClick={() => setWhatsappModalOpen(true)}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#8B626C] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#8B626C] transition-colors hover:bg-[#8B626C] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Preview WhatsApp Enquiry
              </button>
            </div>
          </div>

          {/* Right Form / Demo Confirmation Column */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#E6DBD2] bg-white p-6 sm:p-8">
              {submittedRequest ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="appointment-confirmation"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#8B626C]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B626C]">
                        Demo Enquiry Received
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#292526]">
                        Thank you, {submittedRequest.fullName.trim()}.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C5456]">
                        Your demonstration enquiry has been recorded in this preview session.{" "}
                        <strong className="font-semibold text-[#292526]">
                          Your appointment is not confirmed
                        </strong>{" "}
                        because no real salon booking system is connected to this portfolio
                        concept.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 border-y border-[#E6DBD2] py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B626C]">
                        Service Requested
                      </dt>
                      <dd className="mt-1 font-medium text-[#292526]">
                        {submittedService?.name} ({submittedCategory?.label})
                      </dd>
                      {submittedService && (
                        <dd className="text-xs text-[#5C5456] tabular-nums">
                          Sample Price: {submittedService.samplePrice} · Est.{" "}
                          {submittedService.duration}
                        </dd>
                      )}
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B626C]">
                        Preferred Slot
                      </dt>
                      <dd className="mt-1 font-medium text-[#292526] tabular-nums">
                        {submittedRequest.preferredDate} at {submittedRequest.preferredTime}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B626C]">
                        Contact Details
                      </dt>
                      <dd className="mt-1 text-[#292526] tabular-nums">
                        {submittedRequest.phone}
                      </dd>
                      {submittedRequest.email.trim() && (
                        <dd className="text-xs text-[#5C5456]">{submittedRequest.email}</dd>
                      )}
                    </div>
                    {submittedRequest.message.trim() && (
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B626C]">
                          Additional Notes
                        </dt>
                        <dd className="mt-1 text-[#5C5456]">{submittedRequest.message}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#8B626C] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#754F59]"
                    >
                      Submit Another Demo Enquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => setWhatsappModalOpen(true)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#E6DBD2] bg-[#F7F1EA] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#292526] hover:border-[#C58F91]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      View WhatsApp Message Preview
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292526]"
                      >
                        Full Name <span className="text-[#8B626C]">*</span>
                      </label>
                      <input
                        id="booking-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.fullName}
                        onChange={(e) => handleFieldChange("fullName", e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? "error-full-name" : undefined}
                        placeholder="e.g. Priya Sharma"
                        className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 px-3.5 py-2.5 text-sm text-[#292526] placeholder:text-[#5C5456]/60 focus:border-[#8B626C] focus:bg-white"
                      />
                      {errors.fullName && (
                        <p
                          id="error-full-name"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#9B3B48]"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292526]"
                      >
                        Phone Number <span className="text-[#8B626C]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleFieldChange("phone", e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "error-phone" : undefined}
                        placeholder="e.g. +91 98765 43210"
                        className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 px-3.5 py-2.5 text-sm text-[#292526] tabular-nums placeholder:text-[#5C5456]/60 focus:border-[#8B626C] focus:bg-white"
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#9B3B48]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email (Optional) */}
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292526]"
                    >
                      Email Address{" "}
                      <span className="font-normal normal-case tracking-normal text-[#5C5456]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                      placeholder="e.g. priya@example.com"
                      className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 px-3.5 py-2.5 text-sm text-[#292526] placeholder:text-[#5C5456]/60 focus:border-[#8B626C] focus:bg-white"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#9B3B48]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Service Category */}
                    <div>
                      <label
                        htmlFor="booking-category"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292526]"
                      >
                        Service Category <span className="text-[#8B626C]">*</span>
                      </label>
                      <select
                        id="booking-category"
                        name="categoryId"
                        required
                        value={values.categoryId}
                        onChange={(e) =>
                          handleFieldChange("categoryId", e.target.value as ServiceCategoryId | "")
                        }
                        aria-invalid={Boolean(errors.categoryId)}
                        aria-describedby={errors.categoryId ? "error-category" : undefined}
                        className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 px-3.5 py-2.5 text-sm text-[#292526] focus:border-[#8B626C] focus:bg-white"
                      >
                        <option value="">Select a category</option>
                        {SERVICE_CATEGORIES.map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.label}
                          </option>
                        ))}
                      </select>
                      {errors.categoryId && (
                        <p
                          id="error-category"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#9B3B48]"
                        >
                          {errors.categoryId}
                        </p>
                      )}
                    </div>

                    {/* Specific Service */}
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292526]"
                      >
                        Specific Service <span className="text-[#8B626C]">*</span>
                      </label>
                      <select
                        id="booking-service"
                        name="serviceId"
                        required
                        disabled={!values.categoryId}
                        value={values.serviceId}
                        onChange={(e) => handleFieldChange("serviceId", e.target.value)}
                        aria-invalid={Boolean(errors.serviceId)}
                        aria-describedby={errors.serviceId ? "error-service" : undefined}
                        className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 px-3.5 py-2.5 text-sm text-[#292526] focus:border-[#8B626C] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <option value="">
                          {values.categoryId
                            ? "Select a specific service"
                            : "Choose a category first"}
                        </option>
                        {availableServices.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name} — {service.samplePrice} (Sample)
                          </option>
                        ))}
                      </select>
                      {errors.serviceId && (
                        <p
                          id="error-service"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#9B3B48]"
                        >
                          {errors.serviceId}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292526]"
                      >
                        Preferred Date <span className="text-[#8B626C]">*</span>
                      </label>
                      <div className="relative mt-2">
                        <input
                          id="booking-date"
                          name="preferredDate"
                          type="date"
                          min={todayIso}
                          required
                          value={values.preferredDate}
                          onChange={(e) => handleFieldChange("preferredDate", e.target.value)}
                          aria-invalid={Boolean(errors.preferredDate)}
                          aria-describedby={errors.preferredDate ? "error-date" : undefined}
                          className="block min-h-[44px] w-full rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 px-3.5 py-2.5 text-sm text-[#292526] tabular-nums focus:border-[#8B626C] focus:bg-white"
                        />
                      </div>
                      {errors.preferredDate && (
                        <p
                          id="error-date"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#9B3B48]"
                        >
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292526]"
                      >
                        Preferred Time <span className="text-[#8B626C]">*</span>
                      </label>
                      <select
                        id="booking-time"
                        name="preferredTime"
                        required
                        value={values.preferredTime}
                        onChange={(e) => handleFieldChange("preferredTime", e.target.value)}
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={errors.preferredTime ? "error-time" : undefined}
                        className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 px-3.5 py-2.5 text-sm text-[#292526] tabular-nums focus:border-[#8B626C] focus:bg-white"
                      >
                        <option value="">Select a time slot</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p
                          id="error-time"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#9B3B48]"
                        >
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292526]"
                    >
                      Additional Message{" "}
                      <span className="font-normal normal-case tracking-normal text-[#5C5456]">
                        (Occasion details, hair length, skin preferences)
                      </span>
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => handleFieldChange("message", e.target.value)}
                      placeholder="Share anything that will help us prepare for your visit..."
                      className="mt-2 block w-full rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/40 px-3.5 py-2.5 text-sm text-[#292526] placeholder:text-[#5C5456]/60 focus:border-[#8B626C] focus:bg-white"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#8B626C] px-7 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-150 hover:bg-[#754F59] sm:w-auto"
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      Request Appointment
                    </button>
                    <p className="mt-3 text-xs text-[#5C5456]">
                      Demo form only — submitting does not book a live salon slot or process
                      payments.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Placeholder Preview Modal */}
      {whatsappModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292526]/70 p-4"
          onClick={() => setWhatsappModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-sm border border-[#E6DBD2] bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E6DBD2] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                  Placeholder Integration Preview
                </p>
                <h3
                  id="whatsapp-modal-title"
                  className="mt-1 font-serif text-xl font-semibold text-[#292526]"
                >
                  WhatsApp Enquiry Draft
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappModalOpen(false)}
                aria-label="Close WhatsApp preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E6DBD2] text-[#292526] hover:bg-[#F7F1EA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <p className="text-xs font-medium text-[#5C5456] tabular-nums">
                Destination: {CONTACT_PLACEHOLDERS.whatsappDisplay}
              </p>
              <div className="rounded-sm border border-[#E6DBD2] bg-[#F7F1EA] p-4 text-sm leading-relaxed text-[#292526]">
                {formatWhatsAppEnquiryPreview(submittedRequest ?? values)}
              </div>
              <p className="text-xs leading-relaxed text-[#5C5456]">
                No live WhatsApp number is linked in this demonstration concept. When customized
                for a real salon, replace the placeholder number in{" "}
                <code className="text-[#8B626C]">salonData.ts</code> to activate direct
                WhatsApp messaging.
              </p>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setWhatsappModalOpen(false)}
                  className="min-h-[42px] rounded-sm bg-[#8B626C] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#754F59]"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
