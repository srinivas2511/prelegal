"use client";

import { NdaFormData } from "@/types/nda";

interface NdaPreviewProps {
  data: NdaFormData;
}

function blank(val: string, placeholder: string) {
  return val.trim() ? val : <span className="text-gray-400">{placeholder}</span>;
}

function formatDate(dateStr: string) {
  if (!dateStr) return <span className="text-gray-400">[Effective Date]</span>;
  try {
    return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function NdaPreview({ data }: NdaPreviewProps) {
  return (
    <div className="min-h-full py-8 px-6 flex flex-col items-center">
      {/* Paper */}
      <div
        id="nda-preview"
        className="w-full max-w-[780px] bg-white shadow-lg rounded-sm px-14 py-14 text-[13px] leading-relaxed text-gray-900 font-serif"
        style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
      >
        {/* ── COVER PAGE ── */}
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold tracking-wide uppercase mb-1">
            Mutual Non-Disclosure Agreement
          </h1>
          <p className="text-xs text-gray-500 mt-2">
            Common Paper Standard Terms v1.0 &nbsp;·&nbsp; CC BY 4.0
          </p>
        </div>

        <p className="text-xs text-gray-500 italic mb-6 text-center">
          This Cover Page, together with the Mutual NDA Standard Terms below,
          forms the complete Agreement. Modifications made on this Cover Page
          take precedence over the Standard Terms in the event of conflict.
        </p>

        <hr className="border-gray-300 mb-6" />

        {/* Parties Table */}
        <h2 className="text-sm font-bold uppercase tracking-widest mb-3 text-gray-700">
          Parties
        </h2>
        <table className="w-full text-sm mb-8 border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-2 border border-gray-200 w-1/3 text-xs font-semibold text-gray-600"></th>
              <th className="text-left p-2 border border-gray-200 text-xs font-semibold text-gray-600">
                Party 1
              </th>
              <th className="text-left p-2 border border-gray-200 text-xs font-semibold text-gray-600">
                Party 2
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                label: "Company Name",
                v1: blank(data.party1CompanyName, "[Company Name]"),
                v2: blank(data.party2CompanyName, "[Company Name]"),
              },
              {
                label: "Signatory Name",
                v1: blank(data.party1SignatoryName, "[Name]"),
                v2: blank(data.party2SignatoryName, "[Name]"),
              },
              {
                label: "Signatory Title",
                v1: blank(data.party1SignatoryTitle, "[Title]"),
                v2: blank(data.party2SignatoryTitle, "[Title]"),
              },
              {
                label: "Notice Address",
                v1: blank(data.party1NoticeAddress, "[Address]"),
                v2: blank(data.party2NoticeAddress, "[Address]"),
              },
            ].map(({ label, v1, v2 }) => (
              <tr key={label}>
                <td className="p-2 border border-gray-200 font-semibold text-xs text-gray-600 bg-gray-50">
                  {label}
                </td>
                <td className="p-2 border border-gray-200">{v1}</td>
                <td className="p-2 border border-gray-200">{v2}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Key Terms Table */}
        <h2 className="text-sm font-bold uppercase tracking-widest mb-3 text-gray-700">
          Key Terms
        </h2>
        <table className="w-full text-sm mb-8 border-collapse">
          <tbody>
            {[
              {
                label: "Effective Date",
                value: formatDate(data.effectiveDate),
              },
              {
                label: "Purpose",
                value: blank(data.purpose, "[Purpose]"),
              },
              {
                label: "Term",
                value: blank(data.term, "[Term]"),
              },
              {
                label: "Confidentiality Period",
                value: blank(data.confidentialityPeriod, "[Confidentiality Period]"),
              },
              {
                label: "Governing Law",
                value: blank(data.governingLaw, "[Governing Law]"),
              },
              {
                label: "Chosen Courts",
                value: blank(data.chosenCourts, "[Chosen Courts]"),
              },
            ].map(({ label, value }) => (
              <tr key={label}>
                <td className="p-2 border border-gray-200 font-semibold text-xs text-gray-600 bg-gray-50 w-1/3">
                  {label}
                </td>
                <td className="p-2 border border-gray-200">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Signatures */}
        <h2 className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-700">
          Signatures
        </h2>
        <div className="grid grid-cols-2 gap-8 mb-10">
          {[
            {
              party: "Party 1",
              company: blank(data.party1CompanyName, "[Company Name]"),
              name: data.party1SignatoryName,
              title: data.party1SignatoryTitle,
            },
            {
              party: "Party 2",
              company: blank(data.party2CompanyName, "[Company Name]"),
              name: data.party2SignatoryName,
              title: data.party2SignatoryTitle,
            },
          ].map(({ party, company, name, title }) => (
            <div key={party}>
              <p className="text-xs font-bold text-gray-600 mb-3">{party}</p>
              <div className="space-y-3">
                <div>
                  <div className="border-b border-gray-400 h-8 mb-1" />
                  <p className="text-xs text-gray-500">Signature</p>
                </div>
                <div>
                  <div className="border-b border-gray-300 h-6 mb-1 text-sm leading-6 px-1">
                    {name || ""}
                  </div>
                  <p className="text-xs text-gray-500">Printed Name</p>
                </div>
                <div>
                  <div className="border-b border-gray-300 h-6 mb-1 text-sm leading-6 px-1">
                    {title || ""}
                  </div>
                  <p className="text-xs text-gray-500">Title</p>
                </div>
                <div>
                  <div className="border-b border-gray-300 h-6 mb-1 text-sm leading-6 px-1 text-gray-500">
                    {formatDate(data.effectiveDate)}
                  </div>
                  <p className="text-xs text-gray-500">Date</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── STANDARD TERMS ── */}
        <hr className="border-gray-400 my-8" />

        <div className="text-center mb-8">
          <h2 className="text-lg font-bold uppercase tracking-wide">
            Mutual NDA — Standard Terms
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Common Paper Mutual NDA v1.0 &nbsp;·&nbsp;{" "}
            <a
              href="https://commonpaper.com/standards/mutual-nda/1.0/"
              className="underline"
            >
              commonpaper.com
            </a>
          </p>
        </div>

        <p className="mb-6">
          This Mutual Non-Disclosure Agreement (the{" "}
          <strong>&ldquo;Agreement&rdquo;</strong>) is entered into as of{" "}
          {formatDate(data.effectiveDate)} between{" "}
          <strong>
            {blank(data.party1CompanyName, "[Party 1 Company]")}
          </strong>{" "}
          and{" "}
          <strong>
            {blank(data.party2CompanyName, "[Party 2 Company]")}
          </strong>{" "}
          (each a &ldquo;party&rdquo; and together the &ldquo;parties&rdquo;).
        </p>

        {/* Section 1 */}
        <section className="mb-6">
          <h3 className="font-bold mb-2">1. Confidential Information</h3>
          <p className="mb-3">
            <strong>1.1 Definition.</strong> &ldquo;Confidential
            Information&rdquo; means any non-public information disclosed by one
            party (the &ldquo;Discloser&rdquo;) to the other party (the
            &ldquo;Recipient&rdquo;) in connection with the Purpose, that is
            identified as confidential or that reasonably should be understood to
            be confidential given the nature of the information and circumstances
            of disclosure.
          </p>
          <p className="mb-2">
            <strong>1.2 Exclusions.</strong> Confidential Information does not
            include information that:
          </p>
          <ul className="list-none pl-4 space-y-1">
            <li>
              (a) is or becomes publicly known and generally available through no
              fault of the Recipient;
            </li>
            <li>
              (b) was known to the Recipient before disclosure by the Discloser
              without any obligation of confidentiality;
            </li>
            <li>
              (c) is received from a third party who is free to disclose it
              without restriction; or
            </li>
            <li>
              (d) was independently developed by the Recipient without reference
              to the Discloser&rsquo;s Confidential Information.
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="mb-6">
          <h3 className="font-bold mb-2">2. Obligations</h3>
          <p className="mb-3">
            <strong>2.1 Non-Use and Non-Disclosure.</strong> Each Recipient will:
            (a) use the Discloser&rsquo;s Confidential Information only for the
            Purpose; and (b) protect the Discloser&rsquo;s Confidential
            Information using at least the same protections the Recipient uses
            for its own similar information, but no less than a reasonable
            standard of care.
          </p>
          <p className="mb-3">
            <strong>2.2 Permitted Disclosures.</strong> Each Recipient may
            disclose Confidential Information to its employees, advisors, and
            contractors who have a need to know and are bound by equivalent
            confidentiality obligations.
          </p>
          <p className="mb-3">
            <strong>2.3 Required Disclosures.</strong> If required by law or
            court order, a Recipient may disclose Confidential Information
            provided it gives the Discloser advance notice where possible and
            cooperates with any efforts to obtain confidential treatment.
          </p>
        </section>

        {/* Section 3 */}
        <section className="mb-6">
          <h3 className="font-bold mb-2">3. Term</h3>
          <p>
            This Agreement starts on {formatDate(data.effectiveDate)} and
            continues for{" "}
            <strong>{blank(data.term, "[Term]")}</strong>. Confidentiality
            obligations survive for{" "}
            <strong>
              {blank(data.confidentialityPeriod, "[Confidentiality Period]")}
            </strong>{" "}
            after termination, except that obligations with respect to trade
            secrets continue until the information is no longer a trade secret.
          </p>
        </section>

        {/* Section 4 */}
        <section className="mb-6">
          <h3 className="font-bold mb-2">4. Return or Destruction</h3>
          <p>
            Upon request or expiration, each Recipient will promptly stop using
            and either return or destroy the Discloser&rsquo;s Confidential
            Information, though backup copies may be retained subject to the
            confidentiality obligations in this Agreement.
          </p>
        </section>

        {/* Section 5 */}
        <section className="mb-6">
          <h3 className="font-bold mb-2">5. Remedies</h3>
          <p>
            Each party acknowledges that a breach of this Agreement may cause
            irreparable harm, entitling the Discloser to seek injunctive relief
            in addition to other available remedies.
          </p>
        </section>

        {/* Section 6 */}
        <section className="mb-6">
          <h3 className="font-bold mb-2">6. General</h3>
          <p>
            This Agreement is governed by the laws of{" "}
            <strong>{blank(data.governingLaw, "[Governing Law]")}</strong> and
            disputes will be brought in the{" "}
            <strong>{blank(data.chosenCourts, "[Chosen Courts]")}</strong>. This
            Agreement will be binding on each party&rsquo;s successors and
            permitted assigns. Neither party may assign this Agreement without
            the prior written consent of the other.
          </p>
        </section>

        <hr className="border-gray-200 mt-8 mb-4" />
        <p className="text-xs text-gray-400 text-center">
          This template is free to use under{" "}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            className="underline"
          >
            CC BY 4.0
          </a>
          . Source:{" "}
          <a
            href="https://github.com/CommonPaper/Mutual-NDA"
            className="underline"
          >
            github.com/CommonPaper/Mutual-NDA
          </a>
        </p>
      </div>
    </div>
  );
}
