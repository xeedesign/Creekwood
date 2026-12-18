import React, { useState } from 'react';
import { MapPin, Mail } from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  email?: string;
  phone?: string;
  subject?: string;
}

export const ContactUsPage: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.email.trim()) {
      next.email = 'Please enter your e-mail address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid e-mail address.';
    }

    if (!values.phone.trim()) {
      next.phone = 'Please enter your phone number.';
    } else if (!/^[0-9()#&+*\-=.\s]+$/.test(values.phone.trim())) {
      next.phone = 'Only numbers and phone characters (#, -, *, etc) are accepted.';
    }

    if (!values.subject.trim()) {
      next.subject = 'Please enter a subject.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues({ name: '', email: '', phone: '', subject: '', message: '' });
    }
  };

  return (
    <main id="content" className="w-full bg-white">
      {/* Section 1 (Elementor id: 33ee584) — Top Min-Height Page Banner */}
      <section
        className="relative w-full min-[1025px]:min-h-[300px] flex items-center bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url('/src/assets/images/contact_banner_1797505487813.jpg')`,
        }}
        aria-label="Contact Us Banner"
      >
        <img
          src="/src/assets/images/contact_banner_1797505487813.jpg"
          alt="Contact Us Banner"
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
                  src="/src/assets/images/contact_support_badge_1797505489082.jpg"
                  alt="Creekwood Pharmaceuticals Support"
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
                  src="/src/assets/images/contact_illustration_1797505486530.jpg"
                  alt="Creekwood Pharmaceuticals Contact Support"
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
                  <div>
                    <label htmlFor="form-field-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      id="form-field-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues({ ...values, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full bg-white border border-[#dce4ec] focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333]"
                    />
                  </div>

                  <div>
                    <label htmlFor="form-field-email" className="sr-only">
                      Your E-mail Addres
                    </label>
                    <input
                      id="form-field-email"
                      type="email"
                      required
                      aria-required="true"
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="Your E-mail Addres"
                      className="w-full bg-white border border-[#dce4ec] focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333]"
                    />
                    {errors.email && (
                      <p className="mt-1 mb-0 text-[13px] text-[#c0392b]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-field-phone" className="sr-only">
                      Your Phone Number
                    </label>
                    <input
                      id="form-field-phone"
                      type="tel"
                      required
                      aria-required="true"
                      value={values.phone}
                      onChange={(e) => {
                        setValues({ ...values, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="Your Phone Number"
                      className="w-full bg-white border border-[#dce4ec] focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333]"
                    />
                    {errors.phone && (
                      <p className="mt-1 mb-0 text-[13px] text-[#c0392b]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-field-subject" className="sr-only">
                      Subjects
                    </label>
                    <input
                      id="form-field-subject"
                      type="text"
                      required
                      aria-required="true"
                      value={values.subject}
                      onChange={(e) => {
                        setValues({ ...values, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: undefined });
                      }}
                      placeholder="Subjects"
                      className="w-full bg-white border border-[#dce4ec] focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333]"
                    />
                    {errors.subject && (
                      <p className="mt-1 mb-0 text-[13px] text-[#c0392b]">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-field-message" className="sr-only">
                      Write Your Message
                    </label>
                    <textarea
                      id="form-field-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      placeholder="Write Your Message"
                      className="w-full bg-white border border-[#dce4ec] focus:border-[#236193] focus:outline-none rounded-[3px] px-4 py-3 text-[15px] text-[#333333] resize-y"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full bg-[#236193] hover:bg-[#E77721] text-white text-[15px] font-medium py-3.5 px-6 rounded-[3px] transition-colors duration-200 cursor-pointer"
                    >
                      Send Message
                    </button>
                  </div>

                  {submitted && (
                    <div
                      role="status"
                      className="p-3.5 rounded-[3px] bg-[#edf6ef] border border-[#b7dfc0] text-[#1e6030] text-[14px]"
                    >
                      Thank you for contacting Creekwood Pharmaceuticals LLC. Your enquiry has been recorded. For direct correspondence, you may also reach our teams via the email addresses listed alongside.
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
