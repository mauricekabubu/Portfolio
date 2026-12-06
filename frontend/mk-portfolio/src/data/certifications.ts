export type CertificationStatus = "Earned" | "In Progress" | "Coming Soon";

export type Certification = {
  name: string;
  issuer: string;
  status: CertificationStatus;
  dateEarned?: string;
  expiryDate?: string;
  credentialId?: string;
  verificationUrl?: string;
};

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "Coming Soon",
  },
  {
    name: "AWS Certified Solutions Architect - Associate",
    issuer: "Amazon Web Services",
    status: "Coming Soon",
  },
  {
    name: "Python Certification",
    issuer: "Python Institute",
    status: "Coming Soon",
  },
  {
    name: "Cisco CCNA",
    issuer: "Cisco",
    status: "Coming Soon",
  },
  {
    name: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    status: "Coming Soon",
  },
] as const satisfies readonly Certification[];
