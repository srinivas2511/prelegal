export interface NdaFormData {
  // Party 1
  party1CompanyName: string;
  party1SignatoryName: string;
  party1SignatoryTitle: string;
  party1NoticeAddress: string;

  // Party 2
  party2CompanyName: string;
  party2SignatoryName: string;
  party2SignatoryTitle: string;
  party2NoticeAddress: string;

  // Key Terms
  effectiveDate: string;
  purpose: string;
  term: string;
  confidentialityPeriod: string;
  governingLaw: string;
  chosenCourts: string;
}

export const defaultNdaFormData: NdaFormData = {
  party1CompanyName: "",
  party1SignatoryName: "",
  party1SignatoryTitle: "",
  party1NoticeAddress: "",

  party2CompanyName: "",
  party2SignatoryName: "",
  party2SignatoryTitle: "",
  party2NoticeAddress: "",

  effectiveDate: new Date().toISOString().split("T")[0],
  purpose: "Evaluating a potential business relationship between the parties",
  term: "1 year from the Effective Date",
  confidentialityPeriod:
    "1 year from the Effective Date (or until no longer a trade secret for trade secrets)",
  governingLaw: "",
  chosenCourts: "",
};
