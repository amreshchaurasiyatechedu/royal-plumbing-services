import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUILDING_PROJECT_TYPES,
  BUSINESS_INFO,
  getWhatsAppUrl,
} from '../data/businessData';

interface BuildingQuoteSectionProps {
  selectedProjectType: string;
  selectedConstructionMode: 'New Construction' | 'Renovation';
}

interface BuildingFormValues {
  companyOrName: string;
  contactNumber: string;
  projectLocation: string;
  projectType: string;
  numberOfFloors: string;
  constructionMode: 'New Construction' | 'Renovation';
  estimatedRequirements: string;
  additionalMessage: string;
}

type BuildingFormErrors = Partial<Record<keyof BuildingFormValues, string>>;

function validateIndianPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, '');
  if (/^\+91[6-9]\d{9}$/.test(digits)) return true;
  if (/^91[6-9]\d{9}$/.test(digits)) return true;
  if (/^0?[6-9]\d{9}$/.test(digits)) return true;
  return false;
}

export function BuildingQuoteSection({
  selectedProjectType,
  selectedConstructionMode,
}: BuildingQuoteSectionProps) {
  const [values, setValues] = useState<BuildingFormValues>({
    companyOrName: '',
    contactNumber: '',
    projectLocation: '',
    projectType: selectedProjectType || BUILDING_PROJECT_TYPES[0].title,
    numberOfFloors: '',
    constructionMode: selectedConstructionMode || 'New Construction',
    estimatedRequirements: '',
    additionalMessage: '',
  });

  const [errors, setErrors] = useState<BuildingFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<BuildingFormValues | null>(null);

  useEffect(() => {
    if (selectedProjectType) {
      setValues((prev) => ({
        ...prev,
        projectType: selectedProjectType,
        constructionMode: selectedConstructionMode,
      }));
    }
  }, [selectedProjectType, selectedConstructionMode]);

  const validate = (form: BuildingFormValues): BuildingFormErrors => {
    const nextErrors: BuildingFormErrors = {};

    if (!form.companyOrName.trim() || form.companyOrName.trim().length < 2) {
      nextErrors.companyOrName = 'Please enter your name or company / firm name.';
    }

    if (!form.contactNumber.trim()) {
      nextErrors.contactNumber = 'Please enter a valid 10-digit contact number.';
    } else if (!validateIndianPhone(form.contactNumber.trim())) {
      nextErrors.contactNumber =
        'Enter a valid 10-digit Indian mobile number (e.g., 98765 43210).';
    }

    if (!form.projectLocation.trim() || form.projectLocation.trim().length < 2) {
      nextErrors.projectLocation = 'Please enter the site / project location.';
    }

    if (!form.projectType.trim()) {
      nextErrors.projectType = 'Please select the project type.';
    }

    if (!form.numberOfFloors.trim()) {
      nextErrors.numberOfFloors = 'Please specify the number of floors (e.g., G+3, 4 floors).';
    }

    if (!form.estimatedRequirements.trim() || form.estimatedRequirements.trim().length < 6) {
      nextErrors.estimatedRequirements =
        'Briefly summarize the plumbing scope (e.g., 12 bathrooms, underground & overhead tank lines).';
    }

    return nextErrors;
  };

  const handleChange = <K extends keyof BuildingFormValues>(
    field: K,
    value: BuildingFormValues[K]
  ) => {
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
        companyOrName: '',
        contactNumber: '',
        projectLocation: '',
        projectType: BUILDING_PROJECT_TYPES[0].title,
        numberOfFloors: '',
        constructionMode: 'New Construction',
        estimatedRequirements: '',
        additionalMessage: '',
      });
      setErrors({});
    } catch {
      setStatus('error');
      setSubmitErrorMsg(
        'Could not prepare your quotation request. Please call us directly or reach out on WhatsApp.'
      );
    }
  };

  const buildQuotationWhatsAppUrl = () => {
    if (!submittedSnapshot) return getWhatsAppUrl();
    const lines = [
      'Hello Royal Plumbing Services, I would like a Building Plumbing Contract Quotation:',
      `Name / Company: ${submittedSnapshot.companyOrName}`,
      `Contact Number: ${submittedSnapshot.contactNumber}`,
      `Project Location: ${submittedSnapshot.projectLocation}`,
      `Project Type: ${submittedSnapshot.projectType}`,
      `Number of Floors: ${submittedSnapshot.numberOfFloors}`,
      `Work Type: ${submittedSnapshot.constructionMode}`,
      `Estimated Requirements: ${submittedSnapshot.estimatedRequirements}`,
    ];
    if (submittedSnapshot.additionalMessage.trim()) {
      lines.push(`Additional Message: ${submittedSnapshot.additionalMessage.trim()}`);
    }
    return getWhatsAppUrl(lines.join('\n'));
  };

  return (
    <section
      id="building-quote"
      aria-labelledby="building-quote-heading"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Contract Briefing */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              <span>Building Contract Quotation Desk</span>
            </div>
            <h2
              id="building-quote-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl [text-wrap:balance]"
            >
              For Builders, Contractors, Architects &amp; Building Owners.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your building specifications, floor count, and site location to
              request a structured plumbing contract quotation or arrange an on-site
              inspection.
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-display text-base font-bold text-[#0B192C]">
                What Our Contract Quotations Cover
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li>· Underground intake &amp; overhead tank piping layout</li>
                <li>· Multi-floor supply risers &amp; isolation valve distribution</li>
                <li>· Bathroom, toilet &amp; kitchen internal/external lines</li>
                <li>· Drainage, soil, waste &amp; chamber pipeline work</li>
              </ul>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-xs font-medium text-slate-500">
                  Direct Project Discussion
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 text-base font-bold tabular-nums text-blue-700 hover:text-[#0B192C]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Building Contract Enquiry Form */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[#0B192C]">
              Building Contract Enquiry Form
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Provide your project details below to receive a building plumbing quotation.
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
                      Quotation Request Ready for {submittedSnapshot.companyOrName}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
                      Your details for a{' '}
                      <strong>
                        {submittedSnapshot.numberOfFloors} {submittedSnapshot.projectType}
                      </strong>{' '}
                      ({submittedSnapshot.constructionMode}) in{' '}
                      <strong>{submittedSnapshot.projectLocation}</strong> have been
                      prepared. Send this summary via WhatsApp now to schedule a site
                      review or receive your quotation.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={buildQuotationWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send Quotation Enquiry via WhatsApp</span>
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
                        Submit Another Project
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
                      htmlFor="contract-name"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Name / Company Name
                    </label>
                    <input
                      id="contract-name"
                      name="companyOrName"
                      type="text"
                      required
                      value={values.companyOrName}
                      onChange={(e) => handleChange('companyOrName', e.target.value)}
                      placeholder="e.g., Sharma Developers or Rajesh Patil"
                      aria-invalid={Boolean(errors.companyOrName)}
                      aria-describedby={
                        errors.companyOrName ? 'contract-name-error' : undefined
                      }
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.companyOrName
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                          : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                      }`}
                    />
                    {errors.companyOrName && (
                      <p
                        id="contract-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.companyOrName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contract-phone"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Contact Number
                    </label>
                    <input
                      id="contract-phone"
                      name="contactNumber"
                      type="tel"
                      required
                      value={values.contactNumber}
                      onChange={(e) => handleChange('contactNumber', e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.contactNumber)}
                      aria-describedby={
                        errors.contactNumber ? 'contract-phone-error' : undefined
                      }
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.contactNumber
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                          : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                      }`}
                    />
                    {errors.contactNumber && (
                      <p
                        id="contract-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.contactNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contract-location"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Project Location
                    </label>
                    <input
                      id="contract-location"
                      name="projectLocation"
                      type="text"
                      required
                      value={values.projectLocation}
                      onChange={(e) => handleChange('projectLocation', e.target.value)}
                      placeholder="e.g., Ambernath East, Badlapur, Kalyan"
                      aria-invalid={Boolean(errors.projectLocation)}
                      aria-describedby={
                        errors.projectLocation ? 'contract-location-error' : undefined
                      }
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.projectLocation
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                          : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                      }`}
                    />
                    {errors.projectLocation && (
                      <p
                        id="contract-location-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.projectLocation}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contract-project-type"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Project Type
                    </label>
                    <select
                      id="contract-project-type"
                      name="projectType"
                      required
                      value={values.projectType}
                      onChange={(e) => handleChange('projectType', e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    >
                      {BUILDING_PROJECT_TYPES.map((type) => (
                        <option key={type.id} value={type.title}>
                          {type.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contract-floors"
                      className="block text-sm font-semibold text-[#0B192C]"
                    >
                      Number of Floors
                    </label>
                    <input
                      id="contract-floors"
                      name="numberOfFloors"
                      type="text"
                      required
                      value={values.numberOfFloors}
                      onChange={(e) => handleChange('numberOfFloors', e.target.value)}
                      placeholder="e.g., G+2, G+4, 7 Floors"
                      aria-invalid={Boolean(errors.numberOfFloors)}
                      aria-describedby={
                        errors.numberOfFloors ? 'contract-floors-error' : undefined
                      }
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.numberOfFloors
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                          : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                      }`}
                    />
                    {errors.numberOfFloors && (
                      <p
                        id="contract-floors-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.numberOfFloors}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#0B192C]">
                      New Construction or Renovation
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="New Construction or Renovation"
                      className="mt-1.5 grid grid-cols-2 gap-2 rounded-lg border border-slate-300 bg-white p-1"
                    >
                      {(['New Construction', 'Renovation'] as const).map((mode) => {
                        const isActive = values.constructionMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            role="radio"
                            aria-checked={isActive}
                            onClick={() => handleChange('constructionMode', mode)}
                            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              isActive
                                ? 'bg-[#0B192C] text-white'
                                : 'text-slate-600 hover:text-[#0B192C]'
                            }`}
                          >
                            {mode}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contract-requirements"
                    className="block text-sm font-semibold text-[#0B192C]"
                  >
                    Estimated Project Requirements
                  </label>
                  <input
                    id="contract-requirements"
                    name="estimatedRequirements"
                    type="text"
                    required
                    value={values.estimatedRequirements}
                    onChange={(e) => handleChange('estimatedRequirements', e.target.value)}
                    placeholder="e.g., 16 bathrooms, 8 kitchens, underground sump, overhead tank & drainage lines"
                    aria-invalid={Boolean(errors.estimatedRequirements)}
                    aria-describedby={
                      errors.estimatedRequirements
                        ? 'contract-requirements-error'
                        : undefined
                    }
                    className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.estimatedRequirements
                        ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/20'
                        : 'border-slate-300 bg-white focus:border-blue-700 focus:ring-blue-700/20'
                    }`}
                  />
                  {errors.estimatedRequirements && (
                    <p
                      id="contract-requirements-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.estimatedRequirements}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contract-message"
                    className="block text-sm font-semibold text-[#0B192C]"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="contract-message"
                    name="additionalMessage"
                    rows={3}
                    value={values.additionalMessage}
                    onChange={(e) => handleChange('additionalMessage', e.target.value)}
                    placeholder="Share target start date, preferred material scope (labor-only or with material), or site visit timing..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Preparing Quotation Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Request Building Plumbing Quotation</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
