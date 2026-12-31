// import { ArrowUpRight, Linkedin, Mail, MessageCircle } from "lucide-react";

// const googleFormEmbedUrl =
//   "https://docs.google.com/forms/d/e/1FAIpQLSe1tpeqoL0Nm8V2NLvq_T2_Q0YX2rwsOm3avxeQw2Gg8LYd2A/viewform?embedded=true";

// export default function Contact() {
//   return (
//     <section className="contact-section section-pad" id="contact">
//       <div className="container contact-layout">
//         <div className="contact-copy">
//           <div className="section-index">07 <span> / GET IN TOUCH</span></div>
//           <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
//           <h2>Let’s bring your manuscript <em>to life.</em></h2>
//           <p className="contact-lede">
//             Have a manuscript that needs professional attention? Tell me a little about your project,
//             and let’s discuss how I can help.
//           </p>
//           <div className="contact-email">
//             <span className="email-icon"><Mail size={18} strokeWidth={1.5} /></span>
//             <div>
//               <span>WRITE TO ME DIRECTLY</span>
//               <a href="mailto:estie@edpresssolutions.com">estie@edpresssolutions.com</a>
//             </div>
//             <ArrowUpRight size={17} strokeWidth={1.5} />
//           </div>
//           <div className="contact-socials">
//             <a href="https://wa.me/972552537373" target="_blank" rel="noreferrer">
//               <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
//               <span><small>WHATSAPP</small>+972 55 25 37373</span>
//               <ArrowUpRight size={14} aria-hidden="true" />
//             </a>
//             <a
//               href="https://www.linkedin.com/in/estie-dishon-457b4373"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <Linkedin size={16} strokeWidth={1.6} aria-hidden="true" />
//               <span><small>LINKEDIN</small>Estie Dishon</span>
//               <ArrowUpRight size={14} aria-hidden="true" />
//             </a>
//           </div>
//           <p className="privacy-note">
//             Please don’t attach or send confidential manuscript files with your initial inquiry.
//           </p>
//         </div>

//         <div className="contact-form-wrap">
//           <iframe
//             className="google-form-embed"
//             src={googleFormEmbedUrl}
//             title="Project Inquiry | ED Press Solutions"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Linkedin, Mail, MessageCircle } from "lucide-react";

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSe1tpeqoL0Nm8V2NLvq_T2_Q0YX2rwsOm3avxeQw2Gg8LYd2A/formResponse";

// Entry IDs from the live Google Form
const ENTRY_FULL_NAME = "entry.748920029";
const ENTRY_EMAIL = "entry.2128335020";
const ENTRY_PHONE = "entry.253787083";
const ENTRY_SERVICES = "entry.2075763642";
const ENTRY_PROJECT_NOTES = "entry.1461047048";
const ENTRY_GOOD_TIME = "entry.1124944506";

const SERVICES = [
  "Developmental editing",
  "Copyediting and proofreading",
  "Book design and formatting",
  "Cover design",
  "Publishing consultation",
] as const;

const GOOD_TIME_OPTIONS = ["Morning", "Afternoon", "Evening"] as const;

const inputClass =
  "mt-1.5 w-full rounded-md border border-[#ABA99F]/80 bg-transparent px-3.5 py-2.5 text-sm text-[#163B4C] outline-none transition focus:border-[#163B4C] focus:bg-[#FAF9F5]";

export default function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phonePrefix, setPhonePrefix] = useState("");
  const [phone, setPhone] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [projectNotes, setProjectNotes] = useState("");
  const [goodTime, setGoodTime] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const toggleValue = (current: string[], value: string, setter: (next: string[]) => void) => {
    setter(current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (!fullName.trim() || !email.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your name and email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");

    const params = new URLSearchParams();
    params.append(ENTRY_FULL_NAME, fullName.trim());
    params.append(ENTRY_EMAIL, email.trim());

    if (phone.trim()) {
      const fullPhone =
        phonePrefix === "other" ? phone.trim() : `${phonePrefix} ${phone.trim()}`;
      params.append(ENTRY_PHONE, fullPhone);
    }

    for (const service of services) {
      params.append(ENTRY_SERVICES, service);
    }

    if (projectNotes.trim()) {
      params.append(ENTRY_PROJECT_NOTES, projectNotes.trim());
    }

    for (const time of goodTime) {
      params.append(ENTRY_GOOD_TIME, time);
    }

    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: params.toString(),
      });

      setStatus("submitted");
      setFullName("");
      setEmail("");
      setPhonePrefix("");
      setPhone("");
      setServices([]);
      setProjectNotes("");
      setGoodTime([]);
    } catch {
      setStatus("error");
      setErrorMessage("Could not send your inquiry. Please try again or email Estie directly.");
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
            <div>
              <span>WRITE TO ME DIRECTLY</span>
              <a href="mailto:estie@edpresssolutions.com">estie@edpresssolutions.com</a>
            </div>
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
          <p className="privacy-note">
            Please don’t attach or send confidential manuscript files with your initial inquiry.
          </p>
        </div>

        <div className="contact-form-wrap">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="contact-inquiry-form rounded-xl border border-[#ABA99F]/70 p-6 text-[#163B4C] shadow-sm sm:p-8"
          >
            <div className="mb-6 border-b border-[#ABA99F]/40 pb-4">
              <h3 className="text-xl font-semibold tracking-tight text-[#163B4C]">
                Let’s discuss your manuscript
              </h3>
              <p className="mt-1 text-sm text-[#163B4C]/80">
                Tell me briefly about your project and I’ll get back to you.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="full-name" className="block text-sm font-medium text-[#163B4C]">
                  Full name *
                </label>
                <input
                  id="full-name"
                  name={ENTRY_FULL_NAME}
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email-address" className="block text-sm font-medium text-[#163B4C]">
                    Email address *
                  </label>
                  <input
                    id="email-address"
                    name={ENTRY_EMAIL}
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="phone-number" className="block text-sm font-medium text-[#163B4C]">
                    Phone number
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <select
                      aria-label="Country code"
                      value={phonePrefix}
                      onChange={(e) => setPhonePrefix(e.target.value)}
                      className="w-24 shrink-0 rounded-md border border-[#ABA99F]/80 bg-[#efeee9] px-2 py-2.5 text-sm text-[#163B4C] outline-none transition focus:border-[#163B4C] focus:bg-[#FAF9F5]"
                    >
                      <option value=""></option>
                      <option value="+972">IL +972</option>
                      <option value="+1">US +1</option>
                      <option value="+44">UK +44</option>
                      <option value="+33">FR +33</option>
                      <option value="other">Other</option>
                    </select>
                    <input
                      id="phone-number"
                      name={ENTRY_PHONE}
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-md border border-[#ABA99F]/80 bg-[#efeee9] px-3.5 py-2.5 text-sm text-[#163B4C] outline-none transition focus:border-[#163B4C] focus:bg-[#FAF9F5]"
                    />
                  </div>
                </div>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#163B4C]">
                  Publishing services needed
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {SERVICES.map((service) => (
                    <label key={service} className="inline-flex items-center gap-2 text-sm text-[#163B4C]">
                      <input
                        type="checkbox"
                        checked={services.includes(service)}
                        onChange={() => toggleValue(services, service, setServices)}
                        className="accent-[#163B4C]"
                      />
                      {service}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="project-notes" className="block text-sm font-medium text-[#163B4C]">
                  Tell me a bit about your project
                </label>
                <textarea
                  id="project-notes"
                  name={ENTRY_PROJECT_NOTES}
                  rows={4}
                  placeholder="Word count, format, genre, languages, or anything else you’d like to share. Please don’t paste confidential text."
                  value={projectNotes}
                  onChange={(e) => setProjectNotes(e.target.value)}
                  className={inputClass}
                />
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#163B4C]">
                  Good time to talk
                </legend>
                <div className="flex flex-wrap gap-4">
                  {GOOD_TIME_OPTIONS.map((time) => (
                    <label key={time} className="inline-flex items-center gap-2 text-sm text-[#163B4C]">
                      <input
                        type="checkbox"
                        name={ENTRY_GOOD_TIME}
                        checked={goodTime.includes(time)}
                        onChange={() => toggleValue(goodTime, time, setGoodTime)}
                        className="accent-[#163B4C]"
                      />
                      {time}
                    </label>
                  ))}
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={status === "submitting"}
                style={{ backgroundColor: "#163B4C", color: "#FFFFFF" }}
                className="contact-submit-button w-full rounded-md px-5 py-3 text-sm font-medium transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
              >
                <span style={{ color: "#FFFFFF" }}>
                  {status === "submitting" ? "Sending..." : "Let’s talk"}
                </span>
              </button>

              {status === "submitted" && (
                <p className="text-sm font-medium text-[#163B4C]">
                  Thank you — your inquiry has been submitted.
                </p>
              )}

              {status === "error" && (
                <p className="text-sm text-red-700">
                  {errorMessage || "Please check your entries and try again."}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}