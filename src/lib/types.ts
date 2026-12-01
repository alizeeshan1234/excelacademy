export type Settings = {
  announcement: string;
  announcementLink: string;
  phone: string;
  whatsapp: string;
  email: string;
  googleReviewUrl: string;
  justdialUrl: string;
  instagram: string;
  facebook: string;
  youtube: string;
};

export type Video = {
  id: string;
  url: string;
  poster?: string;
  title: string;
  caption?: string;
  width?: number;
  height?: number;
  createdAt: string;
};

export type Photo = {
  id: string;
  url: string;
  width: number;
  height: number;
  album: string;
  alt: string;
  createdAt: string;
};

export type Testimonial = {
  id: string;
  name: string;
  text: string;
  course?: string;
  source: "student" | "google" | "justdial";
  createdAt: string;
};

export type Enquiry = {
  id: string;
  kind: "enquiry" | "registration" | "workshop";
  status: "new" | "contacted";
  createdAt: string;
  name: string;
  phone: string;
  email?: string;
  course?: string;
  mode?: string;
  message?: string;
  /** Extra answers from the admission form, label to value. */
  details?: Record<string, string>;
};
