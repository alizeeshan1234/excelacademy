export type Course = {
  slug: string;
  name: string;
  short: string;
  /** Headline on the course page. */
  tagline: string;
  /** One line used on cards and in search results. */
  summary: string;
  /** Title used for search engines. */
  seoTitle: string;
  /** Opening paragraphs on the course page. */
  intro: string[];
  learn: string[];
  benefits: string[];
  careersIntro?: string;
  careers: string[];
  /** Facts shown in the details box, label and value. */
  details: { label: string; value: string }[];
  duration?: string;
  closing: { heading: string; text: string };
  isNew?: boolean;
};

export const modes = [
  {
    key: "regular",
    name: "Regular",
    text: "Weekday classroom sessions at our Golconda centre, with demonstrations and teaching practice.",
  },
  {
    key: "weekend",
    name: "Weekend",
    text: "Weekend classes for those who work or study during the week.",
  },
  {
    key: "online",
    name: "Online",
    text: "Live online sessions you can join from home, at your own place and pace.",
  },
] as const;

export const courses: Course[] = [
  {
    slug: "pre-primary-teachers-training",
    name: "Diploma in Pre-Primary Teachers Training",
    short: "PPTTC",
    tagline: "Become a confident and creative pre-primary teacher",
    summary:
      "For aspiring educators who want a rewarding career in nursery, kindergarten and pre-primary education.",
    seoTitle: "Pre Primary Teacher Training Course in Hyderabad (PPTTC)",
    intro: [
      "Do you love working with young children? Do you dream of making a difference in their early learning years?",
      "Our Diploma in Pre-Primary Teachers Training is designed for aspiring educators who wish to build a rewarding career in nursery, kindergarten and pre-primary education.",
      "The programme equips trainees with the essential knowledge, teaching techniques and practical skills required to handle children from Playgroup to UKG.",
    ],
    learn: [
      "Child psychology and child development",
      "Principles of early childhood education",
      "Lesson planning and classroom management",
      "Teaching English, Mathematics and Environmental Studies",
      "Phonics and language development",
      "Rhymes, storytelling and creative activities",
      "Art, craft and activity-based learning",
      "Teaching-learning materials (TLM)",
      "Classroom demonstrations and teaching practice",
      "Assessment and evaluation of young learners",
    ],
    benefits: [
      "Develop confidence in handling young children.",
      "Learn modern and child-friendly teaching methods.",
      "Gain practical classroom teaching skills.",
      "Understand children's learning behaviour.",
      "Improve communication and presentation skills.",
      "Prepare for interviews in reputed schools.",
    ],
    careersIntro:
      "After completing the programme, you can explore opportunities as:",
    careers: [
      "Nursery Teacher",
      "Pre-Primary Teacher",
      "Kindergarten Teacher",
      "Play School Teacher",
      "Montessori Assistant Teacher",
      "Daycare Educator",
      "Preschool Coordinator",
      "Home Tutor",
      "Early Learning Centre Educator",
    ],
    duration: "3 months",
    details: [
      { label: "Duration", value: "3 months" },
      { label: "Eligibility", value: "Intermediate / 12th pass" },
      { label: "Mode", value: "Online training" },
      { label: "Classes", value: "Monday to Friday" },
    ],
    closing: {
      heading: "Turn your love for children into a rewarding teaching career",
      text: "We combine theoretical knowledge with practical teaching experience to help you become a confident and capable educator.",
    },
  },
  {
    slug: "elementary-teachers-training",
    name: "Diploma in Elementary Teachers Training",
    short: "Elementary",
    tagline: "Prepare yourself to teach, inspire and lead",
    summary:
      "The pedagogical skills and classroom techniques needed to teach children at the primary level.",
    seoTitle: "Elementary Teacher Training Institute in Hyderabad",
    intro: [
      "Teaching elementary-level children requires patience, subject knowledge, creativity and the ability to make learning interesting.",
      "Our Diploma in Elementary Teachers Training is designed to prepare aspiring teachers with the essential pedagogical skills and classroom techniques required to teach children at the primary level.",
      "The programme focuses on developing effective teaching strategies, subject knowledge and classroom management skills.",
    ],
    learn: [
      "Child development and educational psychology",
      "Principles of elementary education",
      "Teaching methodologies for different subjects",
      "English language teaching",
      "Mathematics teaching techniques",
      "Environmental Studies",
      "Lesson planning and preparation",
      "Classroom management",
      "Teaching aids and digital learning tools",
      "Assessment and evaluation methods",
      "Inclusive education",
      "Activity-based and experiential learning",
      "Classroom demonstrations",
    ],
    benefits: [
      "Develop strong teaching and presentation skills.",
      "Learn how to make difficult concepts easy for children.",
      "Improve classroom management abilities.",
      "Develop effective lesson-planning skills.",
      "Gain confidence in teaching primary-level subjects.",
      "Understand different learning abilities and needs.",
    ],
    careers: [
      "Primary School Teacher",
      "Elementary Teacher",
      "Subject Teacher",
      "Assistant Teacher",
      "Home Tutor",
      "Academic Coordinator",
      "Learning Centre Educator",
      "Educational Content Developer",
    ],
    duration: "4 months",
    details: [
      { label: "Duration", value: "4 months" },
      { label: "Eligibility", value: "Graduation" },
      {
        label: "Mode",
        value: "Contact us for available batches and learning options",
      },
    ],
    closing: {
      heading: "Your future as an educator begins here",
      text: "At Excel Academy, we focus on developing knowledgeable, confident and skilled teachers who can make a positive difference in children's education.",
    },
  },
  {
    slug: "montessori-teachers-training",
    name: "Diploma in Montessori Teachers Training",
    short: "Montessori",
    tagline: "Learn the art of Montessori teaching",
    summary:
      "Understand and apply Montessori principles: child-centred education, hands-on materials and independent learning.",
    seoTitle: "Montessori Teacher Training Course in Hyderabad",
    intro: [
      "Montessori education encourages children to explore, discover and learn independently.",
      "Our Diploma in Montessori Teachers Training prepares aspiring teachers to understand and implement Montessori principles in early childhood classrooms.",
      "The programme introduces trainees to child-centred education, hands-on learning materials and practical teaching techniques that encourage children's natural curiosity and creativity.",
    ],
    learn: [
      "Introduction to Montessori education",
      "Maria Montessori and her educational philosophy",
      "Montessori principles and methods",
      "Practical life activities",
      "Sensorial activities",
      "Language development",
      "Montessori Mathematics",
      "Introduction to cultural activities",
      "Montessori teaching materials",
      "Classroom preparation and organisation",
      "Observation and assessment",
      "Child-centred teaching techniques",
    ],
    benefits: [
      "Understand the Montessori method of education.",
      "Learn to prepare engaging learning environments.",
      "Develop skills in handling preschool children.",
      "Learn hands-on teaching activities.",
      "Encourage independent learning and creativity.",
      "Build confidence as an early childhood educator.",
    ],
    careers: [
      "Montessori Teacher",
      "Nursery Teacher",
      "Preschool Educator",
      "Montessori Assistant",
      "Kindergarten Teacher",
      "Daycare Educator",
      "Preschool Activity Coordinator",
      "Independent Preschool Entrepreneur",
    ],
    duration: "3 months",
    details: [
      { label: "Duration", value: "3 months" },
      { label: "Eligibility", value: "12th pass" },
      { label: "Mode", value: "Contact us for available batches" },
    ],
    closing: {
      heading: "Become a teacher who inspires independent learning",
      text: "Join Excel Academy and learn how to create meaningful learning experiences for young children.",
    },
  },
  {
    slug: "early-childhood-education",
    name: "Diploma in Early Childhood Education",
    short: "ECE",
    isNew: true,
    tagline: "Build strong foundations for young minds",
    summary:
      "How young children grow, learn, communicate and develop, and how to create safe, stimulating places for them to learn.",
    seoTitle: "Early Childhood Education Course in Hyderabad",
    intro: [
      "The early years of a child's life are the most important for physical, emotional, social and cognitive development.",
      "Our Diploma in Early Childhood Education is designed for aspiring educators who want to understand how young children grow, learn, communicate and develop.",
      "This programme focuses on the holistic development of children and prepares trainees to create safe, stimulating and supportive learning environments.",
    ],
    learn: [
      "Introduction to Early Childhood Education",
      "Stages of child growth and development",
      "Cognitive and language development",
      "Social and emotional development",
      "Physical and motor development",
      "Play-based learning",
      "Activity-based teaching methods",
      "Storytelling, rhymes and creative expression",
      "Early literacy and numeracy",
      "Health, hygiene and child safety",
      "Nutrition and well-being",
      "Inclusive early childhood education",
      "Parent-teacher communication",
      "Observation and child assessment",
    ],
    benefits: [
      "Understand the complete development of young children.",
      "Learn age-appropriate teaching techniques.",
      "Develop skills in planning engaging activities.",
      "Understand children's emotional and social needs.",
      "Create positive and stimulating learning environments.",
      "Build confidence in working with children and parents.",
    ],
    careers: [
      "Early Childhood Educator",
      "Preschool Teacher",
      "Nursery Educator",
      "Daycare Centre Educator",
      "Child Development Centre Assistant",
      "Preschool Coordinator",
      "Early Learning Facilitator",
      "Preschool Entrepreneur",
    ],
    details: [
      { label: "Duration", value: "Contact us for the next batch" },
      { label: "Mode", value: "Contact us for available batches" },
    ],
    closing: {
      heading: "Nurture young minds. Shape brighter futures.",
      text: "We focus on practical knowledge, child-centred learning and professional development to prepare you for the growing early childhood education sector.",
    },
  },
  {
    slug: "phonics-teachers-training",
    name: "Phonics Teachers Training",
    short: "Phonics",
    tagline: "Teach children to read with confidence",
    summary:
      "For teachers, aspiring educators and parents who want to teach children the sounds of English and build strong early reading skills.",
    seoTitle: "Phonics Teacher Training Course in Hyderabad",
    intro: [
      "Phonics is one of the most effective approaches to developing early reading and spelling skills.",
      "Our Phonics Teachers Training programme is designed for teachers, aspiring educators and parents who want to understand how to teach children the sounds of English and develop strong foundational literacy skills.",
      "The course introduces the 42 basic letter sounds through structured, interactive and child-friendly teaching techniques.",
    ],
    learn: [
      "Introduction to phonics",
      "The 42 basic letter sounds",
      "Letter-sound recognition",
      "Blending techniques",
      "Segmenting techniques",
      "CVC words",
      "Digraphs and alternative sounds",
      "Tricky words",
      "Reading and spelling development",
      "Phonics games and activities",
      "Flashcards and teaching resources",
      "Lesson planning and classroom demonstrations",
    ],
    benefits: [
      "Learn systematic phonics teaching techniques.",
      "Develop skills to teach early reading.",
      "Improve children's pronunciation and decoding skills.",
      "Make reading enjoyable through activities.",
      "Gain confidence in conducting phonics sessions.",
      "Add a valuable professional skill to your teaching profile.",
    ],
    careers: [
      "Phonics Teacher",
      "Reading Instructor",
      "Preschool English Teacher",
      "Primary English Teacher",
      "Reading and Literacy Tutor",
      "Home Tutor",
      "Independent Phonics Trainer",
      "Online Reading Instructor",
    ],
    duration: "1 month",
    details: [
      { label: "Duration", value: "1 month" },
      {
        label: "Eligibility",
        value: "Teachers, aspiring teachers and interested learners",
      },
      { label: "Training", value: "Practical and activity-based sessions" },
    ],
    closing: {
      heading: "Give children the gift of reading",
      text: "Join Excel Academy and become a confident phonics educator.",
    },
  },
  {
    slug: "spoken-english",
    name: "Communicative Spoken English",
    short: "Spoken English",
    tagline: "Speak English with confidence. Communicate without hesitation.",
    summary:
      "For beginners who want to improve their spoken English, vocabulary, pronunciation and confidence.",
    seoTitle: "Spoken English Classes in Hyderabad",
    intro: [
      "English communication is an important skill for professional growth, interviews and everyday interactions.",
      "Our Communicative Spoken English programme is specially designed for beginners and learners who want to improve their spoken English, vocabulary, pronunciation and confidence.",
      "The course focuses on practical communication rather than memorising grammar rules.",
    ],
    learn: [
      "Basic English grammar",
      "Sentence formation",
      "Everyday English conversations",
      "Vocabulary development",
      "Correct pronunciation",
      "Speaking fluently and confidently",
      "Asking and answering questions",
      "Public speaking basics",
      "Group discussions",
      "Interview preparation",
      "Communication in professional situations",
      "Confidence-building activities",
    ],
    benefits: [
      "Overcome hesitation while speaking English.",
      "Improve vocabulary and sentence formation.",
      "Develop fluency and pronunciation.",
      "Communicate confidently in everyday situations.",
      "Prepare for job interviews.",
      "Improve professional communication skills.",
    ],
    careersIntro:
      "Improved English communication can help you explore opportunities as:",
    careers: [
      "School Teacher",
      "Preschool Educator",
      "Customer Support Executive",
      "Receptionist",
      "Office Assistant",
      "Telecaller",
      "Front Office Executive",
      "Communication Trainer",
    ],
    duration: "2 months",
    details: [
      { label: "Duration", value: "2 months" },
      { label: "Level", value: "Beginner" },
      { label: "Mode", value: "Contact us for available batches" },
    ],
    closing: {
      heading: "Your voice. Your confidence. Your future.",
      text: "At Excel Academy, we help you move from hesitation to confident communication.",
    },
  },
];

/** One colour per course, taken from the bright teaching aids our trainees make. */
const accents = [
  "#2447c9",
  "#e0202f",
  "#0f9d8a",
  "#f2711c",
  "#d6337a",
  "#0b84c9",
];
export function courseAccent(slug: string) {
  return accents[
    Math.max(
      0,
      courses.findIndex((c) => c.slug === slug),
    ) % accents.length
  ];
}

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
