import seedPhotos from "./seed-photos.json";
import type { Photo, Settings, Testimonial, Video } from "@/lib/types";

const SEEDED_AT = "2026-03-30T00:00:00.000Z";

export const defaultSettings: Settings = {
  announcement:
    "Admissions open. New batches commencing shortly, with online and flexible learning options.",
  announcementLink: "/register",
  phone: "+91 98850 96365",
  whatsapp: "+91 98850 96365",
  email: "contact@excelteacherstraining.com",
  googleReviewUrl: "",
  justdialUrl: "",
  instagram: "",
  facebook: "",
  youtube: "",
};

/** Testimonials carried over from the previous website. */
export const defaultTestimonials: Testimonial[] = [
  {
    name: "Fatima",
    text: "Excel Academy helped me gain confidence and channelise my skills and talents. I got an opportunity to learn new things. The trainers are very helpful and kind.",
  },
  {
    name: "Shaheen",
    text: "It is a great experience being a part of Excel Academy. I got to learn so much. They provided excellent training and support throughout the course. Thanks to the team.",
  },
  {
    name: "Tulsi",
    text: "Thank you Excel Academy for helping me to achieve my dream of becoming a successful teacher. From course content to trainer support and teaching practice, everything is excellent.",
  },
  {
    name: "Syeda Rabia",
    text: "Teachers training at Excel Academy has brought a lot of improvement in me through practical exposure. Now I feel very confident and ready to face difficulties.",
  },
  {
    name: "Shilpa S",
    text: "Excel Academy is one of the best teachers training institutes for every aspiring teacher. It changed my life as a person and helped me in grooming myself.",
  },
  {
    name: "Tabasum",
    text: "Choosing an online course at Excel Academy helped me to spend time studying and learning at my own pace. Online live classes helped me understand the course curriculum easily and learn innovative teaching techniques.",
  },
].map((t, i) => ({
  ...t,
  id: `seed-testimonial-${i + 1}`,
  source: "student" as const,
  createdAt: SEEDED_AT,
}));

/** Graduation photos first, then the older classroom pictures. */
const orderedSeedPhotos = [...seedPhotos].sort(
  (a, b) =>
    Number(b.file.startsWith("graduation")) -
    Number(a.file.startsWith("graduation")),
);

export const defaultPhotos: Photo[] = orderedSeedPhotos.map((p) => {
  const graduation = p.file.startsWith("graduation");
  return {
    id: `seed-${p.file.replace(/\.jpg$/, "")}`,
    url: `/seed/photos/${p.file}`,
    width: p.width,
    height: p.height,
    album: graduation
      ? "Graduation Ceremony 2025"
      : "Teaching aids and classroom work",
    alt: graduation
      ? "Excel Academy graduates on stage with their certificates at the 2025 graduation ceremony"
      : "Teaching aid made by an Excel Academy trainee",
    createdAt: graduation ? SEEDED_AT : "2020-01-15T00:00:00.000Z",
  };
});

export const defaultVideos: Video[] = [
  {
    id: "seed-graduation-2025",
    url: "/seed/videos/graduation-2025.mp4",
    poster: "/seed/videos/graduation-2025.jpg",
    title: "Graduation Ceremony 2025",
    caption:
      "Proud moments from our graduation ceremony. Congratulations to our students.",
    width: 624,
    height: 352,
    createdAt: SEEDED_AT,
  },
];

export const partners = [
  { name: "Canopus School", logo: "/seed/partners/canopus-school.png" },
  { name: "Suyog Kidz", logo: "/seed/partners/suyog-kidz.png" },
  {
    name: "Suyog International School",
    logo: "/seed/partners/suyog-international-school.png",
  },
  { name: "Craft Academy", logo: "/seed/partners/craft-academy.png" },
  { name: "Fenix Tutorials", logo: "/seed/partners/fenix-tutorials.png" },
  { name: "AI Play School", logo: "/seed/partners/ai-play-school.png" },
];
