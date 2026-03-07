"use client";

import { useState } from "react";
import NdaForm from "@/components/NdaForm";
import NdaPreview from "@/components/NdaPreview";
import { NdaFormData, defaultNdaFormData } from "@/types/nda";

export default function Home() {
  const [formData, setFormData] = useState<NdaFormData>(defaultNdaFormData);
  const [isDownloading, setIsDownloading] = useState(false);

  async function handleDownload() {
    setIsDownloading(true);
    try {
      const { downloadNdaAsPdf } = await import("@/lib/pdfDownload");
      const party1 = formData.party1CompanyName || "Party1";
      const party2 = formData.party2CompanyName || "Party2";
      const filename = `Mutual-NDA_${party1}_${party2}.pdf`
        .replace(/\s+/g, "_")
        .replace(/[^a-zA-Z0-9_.-]/g, "");
      await downloadNdaAsPdf("nda-preview", filename);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <main className="flex h-screen overflow-hidden bg-gray-100">
      {/* ── Left Panel: Form ── */}
      <div className="w-[400px] min-w-[320px] h-full overflow-y-auto bg-white border-r border-gray-200 flex flex-col shadow-sm">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2 mb-0.5">
            <svg
              className="h-5 w-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h1 className="text-base font-bold text-gray-900">
              Mutual NDA Creator
            </h1>
          </div>
          <p className="text-xs text-gray-400 ml-7">
            Fill in the details — the document updates live
          </p>
        </div>

        {/* Form */}
        <div className="flex-1 px-6 py-5">
          <NdaForm
            data={formData}
            onChange={setFormData}
            onDownload={handleDownload}
            isDownloading={isDownloading}
          />
        </div>
      </div>

      {/* ── Right Panel: Preview ── */}
      <div className="flex-1 h-full overflow-y-auto">
        {/* Preview Header */}
        <div className="sticky top-0 z-10 bg-gray-200 border-b border-gray-300 px-6 py-2.5 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">
            Document Preview
          </span>
          <span className="text-xs text-gray-400">
            Mutual NDA · Common Paper v1.0
          </span>
        </div>

        <NdaPreview data={formData} />
      </div>
    </main>
  );
}
