import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  getWhatsAppUrl,
} from '../data/businessData';

interface ContactSectionProps {
  selectedService: string;
  selectedLocation: string;
}

interface FormValues {
  name: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function validateIndianPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, '');
  if (/^\+91[6-9]\d{9}$/.test(digits)) return true;
  if (/^91[6-9]\d{9}$/.test(digits)) return true;
  if (/^0?[6-9]\d{9}$/.test(digits)) return true;
  return false;
}

export function ContactSection({
  selectedService,
  selectedLocation,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    service: selectedService || SERVICES[0].title,
    location: selectedLocation || '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormValues | null>(null);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (selectedLocation) {
      setValues((prev) => ({ ...prev, location: selectedLocation }));
    }
  }, [selectedLocation]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    } else if (!validateIndianPhone(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (e.g., 98765 43210).';
    }

    if (!form.service.trim()) {
      nextErrors.service = 'Please select the plumbing service you need.';
    }

    if (!form.location.trim() || form.location.trim().length < 2) {
      nextErrors.location = 'Please enter your locality or landmark in Ambernath.';
    }

    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Briefly describe the plumbing issue (at least 8 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setSubmitErrorMsg('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setSubmitErrorMsg('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 650));
      setSubmittedSnapshot({ ...values });
      setStatus('success');
      setValues({
        name: '',
        phone: '',
        service: SERVICES[0].title,
        location: '',
        message: '',
      });
      setErrors({});
    } catch {
      setStatus('error');
      setSubmitErrorMsg(
        'Could not process your request right now. Please call us directly or message on WhatsApp.'
      );
    }
  };

  const buildSubmittedWhatsAppUrl = () => {
    if (!submittedSnapshot) return getWhatsAppUrl();
    const text = [
      `Hello Royal Plumbing Services,`,
      `Name: ${submittedSnapshot.name}`,
      `Phone: ${submittedSnapshot.phone}`,
      `Service: ${submittedSnapshot.service}`,
      `Location: ${submittedSnapshot.location}`,
      `Details: ${submittedSnapshot.message}`,
    ].join('\n');
    return getWhatsAppUrl(text);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-blue-700">
            Contact &amp; Dispatch
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl [text-wrap:balance]"
          >
            Book a plumber in Ambernath or request an estimate.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Call us anytime for 24/7 urgent dispatch, or submit your service details below
            for a quick callback or WhatsApp confirmation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Business Details & Google Map */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-[#0B192C]">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{BUSINESS_INFO.category}</p>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#0B192C]">Address</dt>
                    <dd className="mt-0.5 leading-relaxed text-slate-600">
                      {BUSINESS_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#0B192C]">24/7 Helpline</dt>
                    <dd className="mt-0.5">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold tabular-nums text-blue-700 transition-colors hover:text-[#0B192C]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#0B192C]">Working Hours</dt>
                    <dd className="mt-0.5 text-slate-600">
                      {BUSINESS_INFO.workingHours} · Monday to Sunday
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0B192C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BUSINESS_INFO.googleMapsProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 px-2 py-2 text-sm font-semibold text-blue-700 transition-colors hover:text-[#0B192C] whitespace-nowrap shrink-0"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <span className="text-xs font-semibold text-slate-700">
                  Google Maps · Ambernath 421501
                </span>
                <a
                  href={BUSINESS_INFO.googleMapsProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-[#0B192C]"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <div className="aspect-[16/10] w-full bg-slate-100">
                <iframe
                  title="Royal Plumbing Services location on Google Maps in Ambernath"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[#0B192C]">
              Service Enquiry Form
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Fill out the details below and send directly or via WhatsApp for fast
              scheduling.
            </p>

            {status === 'success' && submittedSnapshot ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-slate-900"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-lg font-bold text-emerald-950">
                      Enquiry Prepared for {submittedSnapshot.name}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
                      Your request for <strong>{submittedSnapshot.service}</strong> in{' '}
                      <strong>{submittedSnapshot.location}</strong> is ready. For the
                      fastest technician dispatch, tap below to send these details directly
                      to our 24/7 WhatsApp desk or call{' '}
                      <span className="tabular-nums font-semibold">
                        {BUSINESS_INFO.phoneDisplay}
                      </span>
                      .
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={buildSubmittedWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp Now</span>
                      </a>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-300 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus('idle');
                          setSubmittedSnapshot(null);
                        }}
                        className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-semibold text-emerald-900 underline underline-offset-4 hover:text-emerald-700"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {status === 'error' && submitErrorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitErrorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Customer Name
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                          : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                          : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Required Service
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      required
                      value={values.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Location
                    </label>
                    <input
                      id="enquiry-location"
                      name="location"
                      type="text"
                      required
                      value={values.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      placeholder="e.g., Mahalaxmi Nagar, Ambernath East"
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={errors.location ? 'enquiry-location-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.location
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                          : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                      }`}
                    />
                    {errors.location && (
                      <p
                        id="enquiry-location-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#0B192C]"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Describe the plumbing work needed (e.g., bathroom tap leakage, pipe replacement, choked sink)..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                        : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="enquiry-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Submit Plumbing Enquiry</span>
                      </>
                    )}
                  </button>

                  <p className="text-xs text-slate-500">
                    Urgent emergency? Call{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-semibold tabular-nums text-blue-700 hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
