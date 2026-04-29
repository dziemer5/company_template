export interface Review {
  id: bigint;
  starRating: bigint;
  clientName: string;
  titleOrCompany: string;
  quote: string;
  createdAt: bigint;
}

export interface ReviewInput {
  starRating: bigint;
  clientName: string;
  quote: string;
  titleOrCompany: string;
}

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export interface SubmitResult {
  __kind__: "ok" | "err";
  ok?: bigint;
  err?: string;
}

export type NavItem = {
  label: string;
  href: string;
};

export type ServiceItem = {
  icon: string;
  title: string;
  description: string;
  features: string[];
};

export type BeforeAfterItem = {
  title: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  description: string;
};
