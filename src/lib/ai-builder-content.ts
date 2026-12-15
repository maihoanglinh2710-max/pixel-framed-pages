import { caseImage } from "@/lib/case-studies";

export const aiWorkflow = [
  "Idea",
  "Prompt",
  "Generate many options",
  "Pick the best",
  "Refine by hand in Canva Pro or Photoshop",
] as const;

export const phamKhangPages = [
  caseImage(
    "ailab-phamkhang-cover.jpg",
    "PhamKhang Makeup Class advanced makeup education course book cover",
  ),
  caseImage(
    "ailab-phamkhang-chapter1.jpg",
    "PhamKhang Makeup Class course book opening page for chapter one",
  ),
  caseImage(
    "ailab-phamkhang-angles.jpg",
    "PhamKhang Makeup Class lesson showing consistent model photographs across face angles",
  ),
  caseImage(
    "ailab-phamkhang-skin.jpg",
    "PhamKhang Makeup Class lesson about skin analysis with AI-generated model examples",
  ),
  caseImage(
    "ailab-phamkhang-foundation-errors.jpg",
    "PhamKhang Makeup Class lesson showing common foundation mistakes and corrections",
  ),
] as const;

export const productConcepts = [
  {
    title: "PowerNap backpack – team leader",
    description: "A backpack that turns into a micro-rest station, plus its companion app UI.",
    images: [
      caseImage(
        "ailab-powernap-infographic.jpg",
        "PowerNap Edition backpack infographic explaining its transformation into a micro-rest station",
      ),
      caseImage(
        "ailab-powernap-app-ui.jpg",
        "PowerNap companion app interface for nap settings and smart backpack controls",
      ),
    ],
  },
  {
    title: "Health-Guard smart plate – individual project",
    description:
      "A ceramic plate concept with a sensor glaze, shown in use, plus an authenticity app.",
    images: [
      caseImage(
        "ailab-minhlong-concept.jpg",
        "Minh Long Health-Guard smart plate product concept and sensor-glaze features",
      ),
      caseImage(
        "ailab-minhlong-before-after.jpg",
        "Health-Guard plate before and after its sensor glaze detects toxins in a meal",
      ),
      caseImage(
        "ailab-minhlong-app.jpg",
        "Health-Guard authenticity app for checking a Minh Long ceramic plate",
      ),
    ],
  },
  {
    title: "Restaurant service blueprint – team project",
    description: "The full customer journey with pain points, as one AI-assisted infographic.",
    images: [
      caseImage(
        "ailab-crystaljade-blueprint.jpg",
        "Crystal Jade restaurant service blueprint showing the customer journey and pain points",
      ),
    ],
  },
] as const;

export const portraitImages = [
  caseImage(
    "ailab-portrait-before-blurred.jpg",
    "Blurred casual snapshot before a free AI portrait edit for an older community member",
  ),
  caseImage(
    "ailab-portrait-after-blurred.jpg",
    "Blurred formal portrait after a free AI edit for an older community member",
  ),
] as const;

export const aiToolkit = [
  {
    label: "Writing & thinking",
    tools: ["ChatGPT", "Claude", "Gemini", "NotebookLM", "Google AI Studio"],
  },
  { label: "Images & video", tools: ["Google Flow", "CapCut AI", "Canva AI"] },
  { label: "Finishing", tools: ["Canva Pro", "Photoshop", "CapCut"] },
] as const;

export const dueeLogo = caseImage(
  "duee-logo.jpg",
  "Duee Academy logo combining a letter D, graduation cap and curious cat",
);

export const dueeFeatures = [
  {
    problem: "Students open the app and don't know what to do",
    feature: 'A "Today" dashboard with pending homework, deadlines and words to review',
    image: caseImage(
      "duee-hero.jpg",
      "Duee Academy Today dashboard with pending homework, deadlines and vocabulary review",
    ),
  },
  {
    problem: "Practice doesn't feel like the real exam",
    feature: "An exam-style reading screen with timer, progress bar and question map",
    image: caseImage(
      "duee-exam-screen.jpg",
      "Duee Academy exam-style reading screen with timer, progress bar and question map",
    ),
  },
  {
    problem: "Students repeat the same mistakes",
    feature: '"My Mistakes" groups every wrong answer by topic for focused review',
    image: caseImage(
      "duee-my-mistakes.jpg",
      "Duee Academy My Mistakes screen grouping wrong answers by topic for focused review",
    ),
  },
  {
    problem: "Vocabulary doesn't stick",
    feature: "Flashcards with 4 modes; words you miss come back sooner",
    image: caseImage(
      "duee-flashcard.jpg",
      "Duee Academy vocabulary flashcards with four practice modes",
    ),
  },
] as const;

export const dueeHowItWorks = caseImage(
  "duee-how-it-works.jpg",
  "Duee Academy learning loop: teacher assigns, student practises, mistakes are saved and weak areas are re-taught",
);
