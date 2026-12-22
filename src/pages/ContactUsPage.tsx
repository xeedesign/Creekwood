import React, { useState } from 'react';
import { MapPin, Mail } from 'lucide-react';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import {
  getCountries,
  getCountryCallingCode,
  isSupportedCountry,
  parsePhoneNumberFromString,
  type CountryCode,
} from 'libphonenumber-js/max';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormField = keyof FormValues;
type FormErrors = Partial<Record<FormField, string>>;
const formFields: FormField[] = ['name', 'email', 'phone', 'subject', 'message'];

const emptyFormValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
const phoneCountries = getCountries()
  .map((country) => ({
    country,
    name: countryNames.of(country) ?? country,
    callingCode: getCountryCallingCode(country),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const successMessage =
  'Thank you for contacting Creekwood Pharmaceuticals LLC. Your message has been sent successfully. Our team will get back to you shortly.';
const errorMessage = 'Unable to send your message. Please try again later.';

const parseValidPhoneNumber = (value: string, country: CountryCode) => {
  const parsed = parsePhoneNumberFromString(value, {
    defaultCountry: country,
    extract: false,
  });
  if (!parsed || !parsed.isValid() || parsed.country !== country) return undefined;
  if (parsed.number.replace(/\D/g, '').length > 15) return undefined;
  return parsed;
};

const validateField = (
  field: FormField,
  value: string,
  phoneCountry: CountryCode,
): string | undefined => {
  const trimmedValue = value.trim();

  switch (field) {
    case 'name':
      if (!trimmedValue) return 'Please enter your name.';
      if (trimmedValue.length < 2) return 'Name must be at least 2 characters.';
      if (!/^(?=.*[\p{L}])[\p{L}\p{M} .'\u2019-]+$/u.test(trimmedValue)) {
        return 'Please enter a valid name.';
      }
      return undefined;
    case 'email':
      if (!trimmedValue) return 'Please enter your e-mail address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
        return 'Please enter a valid e-mail address.';
      }
      return undefined;
    case 'phone': {
      if (!trimmedValue) return 'Please enter your phone number.';
      return parseValidPhoneNumber(trimmedValue, phoneCountry)
        ? undefined
        : 'Please enter a valid phone number.';
    }
    case 'subject':
      return trimmedValue ? undefined : 'Please enter a subject.';
    case 'message':
      if (!trimmedValue) return 'Please enter your message.';
      if (trimmedValue.length < 10) return 'Message must be at least 10 characters.';
      return undefined;
  }
};

export const ContactUsPage: React.FC = () => {
  const [values, setValues] = useState<FormValues>(emptyFormValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'success' | 'error' | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>('US');
  const submittingRef = React.useRef(false);

  const handleChange = (field: FormField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setSubmissionStatus(null);
    setErrors((current) => {
      if (!current[field]) return current;
      const error = validateField(field, value, phoneCountry);
      if (error) return { ...current, [field]: error };
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handlePhoneCountryChange = (value: string) => {
    if (!isSupportedCountry(value)) return;
    setPhoneCountry(value);
    setSubmissionStatus(null);
    setErrors((current) => {
      if (!values.phone.trim() && !current.phone) return current;
      const error = validateField('phone', values.phone, value);
      if (error) return { ...current, phone: error };
      const next = { ...current };
      delete next.phone;
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;
    if (honeypot.trim()) {
      if (import.meta.env.DEV) {
        console.warn('Contact form submission blocked by spam protection.');
      }
      return;
    }

    const trimmedValues: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };
    setValues(trimmedValues);
    const validationErrors: FormErrors = {};
    for (const field of formFields) {
      const error = validateField(field, trimmedValues[field], phoneCountry);
      if (error) validationErrors[field] = error;
    }
    setErrors(validationErrors);
    setSubmissionStatus(null);
    if (Object.keys(validationErrors).length > 0) {
      if (import.meta.env.DEV) {
        console.error(
          `Contact form submission blocked by validation: ${Object.keys(validationErrors).join(', ')}`,
        );
      }
      return;
    }
    const phoneNumber = parseValidPhoneNumber(trimmedValues.phone, phoneCountry);
    if (!phoneNumber) {
      setErrors((current) => ({
        ...current,
        phone: 'Please enter a valid phone number.',
      }));
      return;
    }

    const {
      VITE_EMAILJS_SERVICE_ID,
      VITE_EMAILJS_TEMPLATE_ID,
      VITE_EMAILJS_PUBLIC_KEY,
    } = import.meta.env;
    const missingConfiguration = [
      !VITE_EMAILJS_SERVICE_ID && 'VITE_EMAILJS_SERVICE_ID',
      !VITE_EMAILJS_TEMPLATE_ID && 'VITE_EMAILJS_TEMPLATE_ID',
      !VITE_EMAILJS_PUBLIC_KEY && 'VITE_EMAILJS_PUBLIC_KEY',
    ].filter((variable): variable is string => Boolean(variable));
    if (missingConfiguration.length > 0) {
      console.error(`Contact form configuration is missing: ${missingConfiguration.join(', ')}`);
      setSubmissionStatus('error');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    try {
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        {
          name: trimmedValues.name,
          email: trimmedValues.email,
          phone: phoneNumber.number,
          subject: trimmedValues.subject,
          message: trimmedValues.message,
        },
        {
          publicKey: VITE_EMAILJS_PUBLIC_KEY,
          limitRate: {
            id: 'contact-form',
            throttle: 10000,
          },
        },
      );
      setValues(emptyFormValues);
      setHoneypot('');
      setErrors({});
      setSubmissionStatus('success');
    } catch (error) {
      if (import.meta.env.DEV) {
        if (error instanceof EmailJSResponseStatus) {
          console.error(`EmailJS request failed (${error.status}): ${error.text}`);
        } else if (error instanceof Error) {
          console.error('EmailJS request failed:', error.message);
        } else {
          console.error('EmailJS request failed with an unexpected error.');
        }
      }
      setSubmissionStatus('error');
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <main id="content" className="w-full bg-white">
      {/* Section 1 (Elementor id: 33ee584) — Top Min-Height Page Banner */}
      <section
        className="relative w-full min-[1025px]:min-h-[300px] flex items-center bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url('/assets/images/pharmaceutical-campus-exterior.jpg')`,
        }}
        aria-label="Contact Us Banner"
      >
        <img
          src="/assets/images/pharmaceutical-campus-exterior.jpg"
          alt="Modern pharmaceutical campus and research facility"
          width={1376}
          height={768}
          className="block min-[1025px]:hidden w-full h-auto max-h-[260px] md:max-h-[320px] object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[#236193]/25 pointer-events-none"
          aria-hidden="true"
        />
      </section>

      {/* Section 2 (Elementor id: a830bf7) */}
      <section className="w-full bg-white py-[44px] md:py-[60px] min-[1025px]:py-[60px]">
        <div className="elementor-container-boxed px-[20px] md:px-[32px] min-[1025px]:px-[10px]">
          {/* Inner Section 2a (id: a6feff0) — Intro Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 min-[1025px]:flex min-[1025px]:flex-row items-center gap-[24px] min-[1025px]:gap-10 pb-[44px] md:pb-[56px] min-[1025px]:pb-[60px]">
            {/* Left Column (id: 1f49ae0, fadeInLeft) */}
            <div className="w-full min-[1025px]:w-1/2 cw-animate-fadeInLeft">
              <div className="mb-3">
                <h2 className="m-0 text-[26px] sm:text-[32px] font-bold leading-[1.25] text-[#236193]">
                  We are always here for you.
                </h2>
              </div>
              <div className="mb-5 md:mb-6 text-[16px] leading-[1.65] text-[#54595f]">
                <p className="m-0">
                  We are always here for you, ready to serve, and an approach away.
                </p>
              </div>
              <div>
                <img
                  src="/assets/images/creekwood-brand-mark.jpg"
                  alt="Creekwood Pharmaceuticals brand mark"
                  width={529}
                  height={240}
                  className="w-full max-w-[340px] h-auto block"
                />
              </div>
            </div>

            {/* Right Column (id: b640dc1, fadeInRight) */}
            <div className="w-full min-[1025px]:w-1/2 cw-animate-fadeInRight">
              <div className="flex justify-start min-[1025px]:justify-center">
                <img
                  src="/assets/images/customer-support-representative.jpg"
                  alt="Customer support representative assisting a client"
                  width={798}
                  height={764}
                  className="w-full max-w-none min-[1025px]:max-w-[500px] h-auto block rounded-[4px]"
                />
              </div>
            </div>
          </div>

          {/* Inner Section 2b (id: cf07386) — Form + Here to Help */}
          <div className="bg-[#f4f7fa] rounded-[4px] p-5 sm:p-6 md:p-8 min-[1025px]:p-10 mb-[44px] md:mb-[56px] min-[1025px]:mb-[60px]">
            <div className="flex flex-col min-[912px]:flex-row gap-8 min-[912px]:gap-10 lg:gap-12">
              {/* Left Column (id: d2eb745, fadeInLeft) — Elementor Form (id: 4d9a558) */}
              <div className="w-full min-[912px]:w-1/2 cw-animate-fadeInLeft">
                <div className="mb-2">
                  <h2 className="m-0 text-[26px] sm:text-[30px] font-bold leading-[1.25] text-[#236193]">
                    Contact Us
                  </h2>
                </div>
                <div className="mb-5 md:mb-6 text-[16px] text-[#54595f]">
                  <p className="m-0">Ready to Get Started ?</p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div
                    className="absolute -left-[9999px] h-px w-px overflow-hidden"
                    aria-hidden="true"
                  >
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="form-field-name" className="sr-only">
                      Your Name *
                    </label>
                    <input
                      id="form-field-name"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'form-field-name-error' : undefined}
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your Name *"
                      className={`w-full bg-white border ${errors.name ? 'border-[#c0392b]' : 'border-[#dce4ec]'} focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333]`}
                    />
                    {errors.name && (
                      <p id="form-field-name-error" className="mt-1 mb-0 text-[13px] text-[#c0392b]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-field-email" className="sr-only">
                      Your E-mail Address *
                    </label>
                    <input
                      id="form-field-email"
                      type="email"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'form-field-email-error' : undefined}
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="Your E-mail Address *"
                      className={`w-full bg-white border ${errors.email ? 'border-[#c0392b]' : 'border-[#dce4ec]'} focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333]`}
                    />
                    {errors.email && (
                      <p id="form-field-email-error" className="mt-1 mb-0 text-[13px] text-[#c0392b]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-field-phone" className="sr-only">
                      Your Phone Number *
                    </label>
                    <div className="flex gap-2">
                      <select
                        id="form-field-phone-country"
                        aria-label="Country calling code"
                        aria-required="true"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'form-field-phone-error' : undefined}
                        value={phoneCountry}
                        onChange={(e) => handlePhoneCountryChange(e.target.value)}
                        className={`w-[45%] sm:w-[42%] min-w-0 bg-white border ${errors.phone ? 'border-[#c0392b]' : 'border-[#dce4ec]'} focus:border-[#236193] focus:outline-none rounded-[3px] px-3 py-3 text-[14px] text-[#333333]`}
                      >
                        {phoneCountries.map(({ country, name, callingCode }) => (
                          <option key={country} value={country}>
                            +{callingCode} {name}
                          </option>
                        ))}
                      </select>
                      <input
                        id="form-field-phone"
                        type="tel"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'form-field-phone-error' : undefined}
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="Your Phone Number *"
                        className={`flex-1 min-w-0 bg-white border ${errors.phone ? 'border-[#c0392b]' : 'border-[#dce4ec]'} focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333]`}
                      />
                    </div>
                    {errors.phone && (
                      <p id="form-field-phone-error" className="mt-1 mb-0 text-[13px] text-[#c0392b]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-field-subject" className="sr-only">
                      Subjects *
                    </label>
                    <input
                      id="form-field-subject"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'form-field-subject-error' : undefined}
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Subjects *"
                      className={`w-full bg-white border ${errors.subject ? 'border-[#c0392b]' : 'border-[#dce4ec]'} focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333]`}
                    />
                    {errors.subject && (
                      <p id="form-field-subject-error" className="mt-1 mb-0 text-[13px] text-[#c0392b]">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-field-message" className="sr-only">
                      Write Your Message *
                    </label>
                    <textarea
                      id="form-field-message"
                      rows={4}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'form-field-message-error' : undefined}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Write Your Message *"
                      className={`w-full bg-white border ${errors.message ? 'border-[#c0392b]' : 'border-[#dce4ec]'} focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333] resize-y`}
                    />
                    {errors.message && (
                      <p id="form-field-message-error" className="mt-1 mb-0 text-[13px] text-[#c0392b]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#236193] hover:bg-[#E77721] text-white text-[15px] font-medium py-3.5 px-6 rounded-[3px] transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>

                  {submissionStatus === 'success' && (
                    <div
                      role="status"
                      className="p-3.5 rounded-[3px] bg-[#edf6ef] border border-[#b7dfc0] text-[#1e6030] text-[14px]"
                    >
                      {successMessage}
                    </div>
                  )}
                  {submissionStatus === 'error' && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-[3px] bg-[#fdf0ef] border border-[#e5b7b3] text-[#c0392b] text-[14px]"
                    >
                      {errorMessage}
                    </div>
                  )}
                </form>
              </div>

              {/* Right Column (id: e7c8620, fadeInRight) — Here to Help */}
              <div className="w-full min-[912px]:w-1/2 cw-animate-fadeInRight min-w-0">
                <div className="mb-5 md:mb-6">
                  <h2 className="m-0 text-[26px] sm:text-[30px] font-bold leading-[1.25] text-[#236193]">
                    Here to Help
                  </h2>
                </div>

                {/* Address Block (id: 52ed396 + 36fa9a6) */}
                <div className="flex items-start gap-3.5 sm:gap-4 mb-6">
                  <div className="shrink-0 w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full border-2 border-[#236193] flex items-center justify-center text-[#236193]">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1 pt-1.5 sm:pt-2 text-[15px] leading-[1.6] text-[#54595f]">
                    <p className="m-0 font-medium text-[#333333]">
                      1130 Route 46 W, Parsippany, NJ 07054
                    </p>
                  </div>
                </div>

                {/* Email Enquiries Block (id: cddce82 + headings + mailto lists) */}
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <div className="shrink-0 w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full border-2 border-[#E77721] flex items-center justify-center text-[#E77721]">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-5 pt-0.5 sm:pt-1">
                    <div>
                      <h2 className="m-0 mb-1 text-[16px] font-bold leading-[1.35] text-[#236193]">
                        Adverse event /Product complaint reporting{' '}
                      </h2>
                      <a
                        href="mailto:drugsafety@creekwoodpharma.com"
                        className="inline-block max-w-full break-all sm:break-words text-[15px] text-[#54595f] hover:text-[#E77721] transition-colors"
                      >
                        drugsafety@creekwoodpharma.com
                      </a>
                    </div>

                    <div>
                      <h2 className="m-0 mb-1 text-[16px] font-bold leading-[1.35] text-[#236193]">
                        Sales enquiry
                      </h2>
                      <a
                        href="mailto:sales@creekwoodpharma.com"
                        className="inline-block max-w-full break-all sm:break-words text-[15px] text-[#54595f] hover:text-[#E77721] transition-colors"
                      >
                        sales@creekwoodpharma.com
                      </a>
                    </div>

                    <div>
                      <h2 className="m-0 mb-1 text-[16px] font-bold leading-[1.35] text-[#236193]">
                        Business development and Partnerships
                      </h2>
                      <a
                        href="mailto:bd@creekwoodpharma.com"
                        className="inline-block max-w-full break-all sm:break-words text-[15px] text-[#54595f] hover:text-[#E77721] transition-colors"
                      >
                        bd@creekwoodpharma.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inner Section 2c (id: f31e286, fadeInUp) — How to Reach + Google Map */}
          <div className="cw-animate-fadeInUp">
            <div className="mb-3 text-[18px] font-bold text-[#236193]">
              <p className="m-0">How to Reach</p>
            </div>
            <div className="w-full overflow-hidden rounded-[4px] border border-[#dce4ec]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3017.1!2d-74.3869451!3d40.8635019!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3073d8ec71017%3A0xa4cdd64e491dc60a!2sCreekwood%20Pharmaceuticals%20LLC!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                title="Creekwood Pharmaceuticals LLC — 1130 US-46, Parsippany, NJ 07054"
                aria-label="Creekwood Pharmaceuticals LLC on Google Maps"
                className="w-full h-[240px] sm:h-[280px] md:h-[300px] border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
