/**
 * Public Employment page copy and the two paper application PDFs
 * (for people who prefer to print and bring a form in).
 */

export const employmentHrEmail = "hr@seljan.com";

export const employmentApplications = [
  {
    downloadName: "Seljan-employment-application.pdf",
    href: "/employment/application-english.pdf",
    id: "en",
    label: "English"
  },
  {
    downloadName: "Seljan-solicitud-de-empleo.pdf",
    href: "/employment/application-spanish.pdf",
    id: "es",
    label: "Spanish"
  }
] as const;

export type EmploymentApplicationLanguage = (typeof employmentApplications)[number]["id"];

export const employment = {
  eyebrow: "Careers",
  title: "Work at Seljan",
  why: [
    "Seljan has been locally family owned since 1967. We are not a branch of a larger corporation — ownership still sits in Lake Mills, and the people making the calls live with the work.",
    "Most of our management team is from this town. That independence lets us think in decades: we invest in the plant, run metals and plastics on one campus, and treat every part as something we will still be proud of years from now."
  ],
  applyEyebrow: "Apply",
  applyHeading: "Ways to apply",
  applyLede:
    "Download a paper copy, complete it, and bring it to the plant — or email it to HR.",
  downloadHeading: "Application forms",
  downloadHelp: "Download a blank English or Spanish form, fill it out, and drop it off at the address below or email it to HR.",
  submitHeading: "Email your application",
  submitHelp:
    "Send the completed form and an optional resume to HR. Do not include your Social Security number — HR will collect that separately if you are hired."
} as const;
