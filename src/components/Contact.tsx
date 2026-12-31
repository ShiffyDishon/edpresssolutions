import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Linkedin, Mail, MessageCircle, Send } from "lucide-react";

type InquiryFields = {
  name: string;
  email: string;
  phone: string;
  phoneCountryCode: string;
  manuscriptType: string;
  pages: string;
  languages: string;
  description: string;
  preferredContactTimes: string[];
};

type SubmissionStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

type FormSubmitResponse = {
  success: boolean | string;
  message?: string;
};

const formSubmitUrl = "https://formsubmit.co/ajax/8eb04dbd7ac841082a932f0ae4907e85";

const countryCallingCodes = [
  { country: "Argentina", code: "+54" },
  { country: "Australia", code: "+61" },
  { country: "Austria", code: "+43" },
  { country: "Belgium", code: "+32" },
  { country: "Brazil", code: "+55" },
  { country: "Canada", code: "+1" },
  { country: "China", code: "+86" },
  { country: "Denmark", code: "+45" },
  { country: "Finland", code: "+358" },
  { country: "France", code: "+33" },
  { country: "Germany", code: "+49" },
  { country: "India", code: "+91" },
  { country: "Ireland", code: "+353" },
  { country: "Israel", code: "+972" },
  { country: "Italy", code: "+39" },
  { country: "Japan", code: "+81" },
  { country: "Mexico", code: "+52" },
  { country: "Netherlands", code: "+31" },
  { country: "New Zealand", code: "+64" },
  { country: "Norway", code: "+47" },
  { country: "Poland", code: "+48" },
  { country: "Portugal", code: "+351" },
  { country: "Russia", code: "+7" },
  { country: "Singapore", code: "+65" },
  { country: "South Africa", code: "+27" },
  { country: "South Korea", code: "+82" },
  { country: "Spain", code: "+34" },
  { country: "Sweden", code: "+46" },
  { country: "Switzerland", code: "+41" },
  { country: "Ukraine", code: "+380" },
  { country: "United Arab Emirates", code: "+971" },
  { country: "United Kingdom", code: "+44" },
  { country: "United States", code: "+1" },
];

function isFormSubmitResponse(value: unknown): value is FormSubmitResponse {
  if (typeof value !== "object" || value === null || !("success" in value)) {
    return false;
  }

  const response = value as Record<string, unknown>;
  return (
    (typeof response.success === "boolean" || typeof response.success === "string") &&
    (response.message === undefined || typeof response.message === "string")
  );
}

const initialFields: InquiryFields = {
  name: "",
  email: "",
  phone: "",
  phoneCountryCode: "+972",
  manuscriptType: "",
  pages: "",
  languages: "",
  description: "",
  preferredContactTimes: [],
};

export default function Contact() {
  const [fields, setFields] = useState(initialFields);
  const [submission, setSubmission] = useState<SubmissionStatus>({ state: "idle" });

  const updateField = (field: keyof InquiryFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    setSubmission((current) =>
      current.state === "sending" ? current : { state: "idle" },
    );
  };

  const togglePreferredContactTime = (time: string, checked: boolean) => {
    setFields((current) => ({
      ...current,
      preferredContactTimes: checked
        ? [...current.preferredContactTimes, time]
        : current.preferredContactTimes.filter((value) => value !== time),
    }));
    setSubmission((current) =>
      current.state === "sending" ? current : { state: "idle" },
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submission.state === "sending") return;

    setSubmission({ state: "sending" });
    try {
      const { phone, phoneCountryCode, preferredContactTimes, ...inquiryFields } = fields;
      const response = await fetch(formSubmitUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: new URLSearchParams({
          ...inquiryFields,
          phone: phone.trim() ? `${phoneCountryCode} ${phone.trim()}` : "",
          preferredContactTimes: preferredContactTimes.length
            ? preferredContactTimes.join(", ")
            : "No preference",
          _subject: `Project inquiry from ${fields.name}`,
          _template: "table",
        }),
      });

      if (!response.ok) {
        throw new Error("The email service could not accept your inquiry. Please try again.");
      }

      const result: unknown = await response.json();
      if (!isFormSubmitResponse(result)) {
        throw new Error("The email service returned an unexpected response. Please try again.");
      }
      if (result.success !== true && result.success !== "true") {
        throw new Error(result.message || "Your inquiry could not be sent. Please try again.");
      }

      setFields(initialFields);
      setSubmission({
        state: "success",
        message: "Your inquiry was sent. Estie will be in touch soon.",
      });
    } catch (error) {
      setSubmission({
        state: "error",
        message:
          error instanceof TypeError
            ? "Could not connect to the email service. Please try again or email directly."
            : error instanceof Error
            ? error.message
            : "Your inquiry could not be sent. Please try again or email directly.",
      });
    }
  };

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <div className="section-index">07 <span> / GET IN TOUCH</span></div>
          <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
          <h2>Let’s bring your manuscript <em>to life.</em></h2>
          <p className="contact-lede">
            Have a manuscript that needs professional attention? Tell me a little about your project,
            and let’s discuss how I can help.
          </p>
          <div className="contact-email">
            <span className="email-icon"><Mail size={18} strokeWidth={1.5} /></span>
            <div><span>WRITE TO ME DIRECTLY</span><a href="mailto:estie@edpresssolutions.com">estie@edpresssolutions.com</a></div>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </div>
          <div className="contact-socials">
            <a href="https://wa.me/972552537373" target="_blank" rel="noreferrer">
              <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
              <span><small>WHATSAPP</small>+972 55 25 37373</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/estie-dishon-457b4373"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={16} strokeWidth={1.6} aria-hidden="true" />
              <span><small>LINKEDIN</small>Estie Dishon</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <p className="privacy-note">Please don’t attach or send confidential manuscript files with your initial inquiry.</p>
        </div>

        <div className="contact-form-wrap">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>Let's Discuss Your Next Project</span></div>
            <div className="form-grid">
              <label>
                Full name <span aria-hidden="true">*</span>
                <input
                  autoComplete="name"
                  name="name"
                  required
                  value={fields.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                />
              </label>
              <label>
                Email address <span aria-hidden="true">*</span>
                <input
                  autoComplete="email"
                  name="email"
                  required
                  type="email"
                  value={fields.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@example.com"
                />
              </label>
              <label className="form-full">
                <span className="form-label-copy">
                  Phone number <span className="optional">(optional)</span>
                </span>
                <span className="phone-input-group">
                  <select
                    autoComplete="tel-country-code"
                    aria-label="Country calling code"
                    name="phoneCountryCode"
                    value={fields.phoneCountryCode}
                    onChange={(event) => updateField("phoneCountryCode", event.target.value)}
                  >
                    {countryCallingCodes.map(({ country, code }) => (
                      <option key={country} value={code}>
                        {country} ({code})
                      </option>
                    ))}
                  </select>
                  <input
                    autoComplete="tel-national"
                    aria-label="Phone number"
                    name="phone"
                    type="tel"
                    value={fields.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                    placeholder="55 123 4567"
                  />
                </span>
              </label>
              <label>
                Type of manuscript
                <select
                  name="manuscriptType"
                  value={fields.manuscriptType}
                  onChange={(event) => updateField("manuscriptType", event.target.value)}
                >
                  <option value="">Select a type</option>
                  <option>Book or manuscript</option>
                  <option>Multilingual manuscript</option>
                  <option>Torah literature or commentary</option>
                  <option>Multi-volume project</option>
                  <option>Other / not sure yet</option>
                </select>
              </label>
              <label>
                <span className="form-label-copy">
                  Number of pages <span className="optional">(optional)</span>
                </span>
                <input
                  name="pages"
                  type="number"
                  min="1"
                  value={fields.pages}
                  onChange={(event) => updateField("pages", event.target.value)}
                  placeholder="Approximate count"
                />
              </label>
              <label>
                <span className="form-label-copy">
                  Languages involved <span className="optional">(optional)</span>
                </span>
                <input
                  name="languages"
                  value={fields.languages}
                  onChange={(event) => updateField("languages", event.target.value)}
                  placeholder="e.g. English, Hebrew"
                />
              </label>
              <fieldset className="form-full time-preference">
                <legend>
                  <span className="form-label-copy">
                    When is a good time to talk to you?{" "}
                    <span className="optional">(optional)</span>
                  </span>
                </legend>
                <div className="time-options">
                  {["Morning", "Afternoon", "Evening"].map((time) => (
                    <label key={time}>
                      <input
                        checked={fields.preferredContactTimes.includes(time)}
                        name="preferredContactTimes"
                        type="checkbox"
                        value={time}
                        onChange={(event) =>
                          togglePreferredContactTime(time, event.target.checked)
                        }
                      />
                      {time}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="form-full">
                Tell me about your project <span aria-hidden="true">*</span>
                <textarea
                  name="description"
                  required
                  rows={4}
                  value={fields.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  placeholder="A brief overview of your manuscript and what you need..."
                />
              </label>
            </div>
            <button
              className="button button-dark submit-button"
              type="submit"
              disabled={submission.state === "sending"}
            >
              {submission.state === "sending" ? "Sending inquiry..." : "Send inquiry"}
              <Send size={15} strokeWidth={1.7} />
            </button>
            {submission.state !== "idle" && (
              <div
                className={`form-status form-status-${submission.state}`}
                role={submission.state === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                <p>
                  {submission.state === "sending"
                    ? "Sending your inquiry..."
                    : submission.message}
                </p>
                {submission.state === "error" && (
                  <a href="mailto:estie@edpresssolutions.com">
                    Email Estie directly
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            )}
            <p className="form-footnote">
              Required fields are marked with an asterisk. Inquiries are sent through FormSubmit;
              please don&apos;t include confidential manuscript material.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
