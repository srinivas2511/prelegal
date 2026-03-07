"use client";

import { NdaFormData } from "@/types/nda";

interface NdaFormProps {
  data: NdaFormData;
  onChange: (data: NdaFormData) => void;
  onDownload: () => void;
  isDownloading: boolean;
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  multiline = false,
}: FieldProps) {
  const inputClass =
    "w-full px-3 py-2 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors";

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
        {label}
      </label>
      {multiline ? (
        <textarea
          className={`${inputClass} resize-none`}
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 mb-3 mt-6 first:mt-0">
      <h2 className="text-sm font-semibold text-gray-800 whitespace-nowrap">
        {title}
      </h2>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  );
}

function set<K extends keyof NdaFormData>(
  data: NdaFormData,
  key: K,
  val: string
): NdaFormData {
  return { ...data, [key]: val };
}

export default function NdaForm({
  data,
  onChange,
  onDownload,
  isDownloading,
}: NdaFormProps) {
  const f =
    (key: keyof NdaFormData) => (val: string) => onChange(set(data, key, val));

  return (
    <div className="flex flex-col gap-0">
      {/* Party 1 */}
      <SectionHeader title="Party 1" />
      <div className="flex flex-col gap-3">
        <Field
          label="Company Name"
          value={data.party1CompanyName}
          onChange={f("party1CompanyName")}
          placeholder="Acme Corp."
        />
        <Field
          label="Signatory Name"
          value={data.party1SignatoryName}
          onChange={f("party1SignatoryName")}
          placeholder="Jane Smith"
        />
        <Field
          label="Signatory Title"
          value={data.party1SignatoryTitle}
          onChange={f("party1SignatoryTitle")}
          placeholder="Chief Executive Officer"
        />
        <Field
          label="Notice Address"
          value={data.party1NoticeAddress}
          onChange={f("party1NoticeAddress")}
          placeholder="123 Main St, San Francisco, CA 94105"
          multiline
        />
      </div>

      {/* Party 2 */}
      <SectionHeader title="Party 2" />
      <div className="flex flex-col gap-3">
        <Field
          label="Company Name"
          value={data.party2CompanyName}
          onChange={f("party2CompanyName")}
          placeholder="Globex Inc."
        />
        <Field
          label="Signatory Name"
          value={data.party2SignatoryName}
          onChange={f("party2SignatoryName")}
          placeholder="John Doe"
        />
        <Field
          label="Signatory Title"
          value={data.party2SignatoryTitle}
          onChange={f("party2SignatoryTitle")}
          placeholder="Chief Executive Officer"
        />
        <Field
          label="Notice Address"
          value={data.party2NoticeAddress}
          onChange={f("party2NoticeAddress")}
          placeholder="456 Market St, New York, NY 10001"
          multiline
        />
      </div>

      {/* Agreement Details */}
      <SectionHeader title="Agreement Details" />
      <div className="flex flex-col gap-3">
        <Field
          label="Effective Date"
          value={data.effectiveDate}
          onChange={f("effectiveDate")}
          type="date"
        />
        <Field
          label="Purpose"
          value={data.purpose}
          onChange={f("purpose")}
          placeholder="Evaluating a potential business relationship..."
          multiline
        />
        <Field
          label="Term"
          value={data.term}
          onChange={f("term")}
          placeholder="1 year from the Effective Date"
        />
        <Field
          label="Confidentiality Period"
          value={data.confidentialityPeriod}
          onChange={f("confidentialityPeriod")}
          multiline
        />
        <Field
          label="Governing Law"
          value={data.governingLaw}
          onChange={f("governingLaw")}
          placeholder="State of Delaware, USA"
        />
        <Field
          label="Chosen Courts"
          value={data.chosenCourts}
          onChange={f("chosenCourts")}
          placeholder="Courts of Delaware, USA"
        />
      </div>

      {/* Download Button */}
      <div className="mt-8">
        <button
          onClick={onDownload}
          disabled={isDownloading}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
        >
          {isDownloading ? (
            <>
              <svg
                className="animate-spin h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              Generating PDF…
            </>
          ) : (
            <>
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                />
              </svg>
              Download PDF
            </>
          )}
        </button>
      </div>

      <p className="mt-3 text-xs text-gray-400 text-center">
        Template sourced from{" "}
        <a
          href="https://commonpaper.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-600"
        >
          Common Paper
        </a>{" "}
        under CC BY 4.0
      </p>
    </div>
  );
}
