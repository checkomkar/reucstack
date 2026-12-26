import type { Metadata } from "next";

export const site = {
  name: "ReucStack",
  url: "https://reucstack.com",
  email: "info@reucstack.com",
  phone: "+91 95945 52799",
  phoneHref: "tel:+919594552799",
  city: "Mumbai",
  country: "India",
  description:
    "ReucStack is an interview outsourcing service. We run structured technical, soft skills and role-based interviews for your candidates and send you a scored report.",
};

/** Per-page metadata. Child `openGraph` objects replace the parent's, so each page sets the full object. */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  article?: { published: string; modified: string };
}): Metadata {
  const { title, description, path, article, absoluteTitle } = opts;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "ReucStack: we run your interviews, you make the hire" };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: site.name,
      locale: "en_US",
      title,
      description,
      url: path,
      images: [image],
      ...(article
        ? { type: "article" as const, publishedTime: article.published, modifiedTime: article.modified }
        : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Guides" },
  { href: "/about", label: "About" },
];

export type Faq = { q: string; a: string };

export const services = [
  {
    id: "technical-interviews",
    name: "Technical interviews",
    short: "Live coding, system design and code review, led by an interviewer who works in the same stack.",
    answer:
      "A technical interview tests whether a candidate can do the engineering work the job needs. Ours are live conversations: the candidate writes code, designs a system or reviews a change while an interviewer asks why.",
    covers: [
      ["Coding challenges", "Algorithm and data structure problems, solved out loud."],
      ["System design", "Architecture, trade-offs and how the design behaves under load."],
      ["Code review", "Reading someone else's code, spotting risk and explaining it."],
      ["Stack knowledge", "Questions specific to the languages and frameworks you use."],
    ],
    listTitle: "Stacks we interview for",
    list: [
      "Frontend: React, Vue, Angular, JavaScript and TypeScript",
      "Backend: Node.js, Python, Java, .NET and Go",
      "Mobile: React Native, Flutter, iOS and Android",
      "DevOps: AWS, Docker, Kubernetes and CI/CD",
      "Data: SQL, NoSQL, machine learning and analytics",
    ],
  },
  {
    id: "soft-skills-assessment",
    name: "Soft skills assessment",
    short: "Behavioural questions with real follow-ups, so you hear what someone did and not what they would say.",
    answer:
      "A soft skills assessment looks at how a person communicates, works with others and handles pressure. We use behavioural questions about past events and score each answer against the same scale for every candidate.",
    covers: [
      ["Behavioural interview", "Past situations explored with the STAR method: situation, task, action, result."],
      ["Situational judgement", "Realistic scenarios from the job, with no single right answer."],
      ["Communication", "Clarity, listening and how well the candidate adapts to the audience."],
      ["Working style", "How the candidate's way of working lines up with the team's values."],
    ],
    listTitle: "What we assess",
    list: [
      "Communication and presentation",
      "Leadership and collaboration",
      "Problem solving and critical thinking",
      "Adaptability and learning",
      "Alignment with your stated values",
    ],
  },
  {
    id: "role-based-evaluations",
    name: "Role-based evaluations",
    short: "An interview built from your job description, weighted towards what the role depends on.",
    answer:
      "A role-based evaluation is an interview designed around one specific job. We turn your job description into a short list of competencies, agree how much each one matters, and write questions for each.",
    covers: [
      ["Custom questions", "Written for the role and kept the same for each candidate."],
      ["Industry context", "Scenarios that sound like your business."],
      ["Competency mapping", "Every question tied to a skill you asked us to test."],
      ["Detailed report", "Scores, evidence and a recommendation for each competency."],
    ],
    listTitle: "Roles we evaluate",
    list: [
      "Software engineers and developers",
      "Product managers and designers",
      "Data scientists and analysts",
      "Sales and marketing",
      "Leadership and executive roles",
    ],
  },
] as const;

export const steps = [
  { title: "Share the job", body: "Send the job description and the skills that matter most. We turn them into an interview plan for you to approve." },
  { title: "We interview", body: "An interviewer from the right field meets each candidate and asks the same core questions in the same order." },
  { title: "Read the report", body: "You get scores, the quotes behind them and a clear recommendation. Turnaround is 48 hours, 24 hours or the same day, depending on plan." },
  { title: "Make the hire", body: "You keep the final decision. Use the report to choose, or to plan your own last round." },
];

export type Currency = "USD" | "INR";

export const plans = [
  {
    name: "Starter",
    fit: "One technical check before your own rounds.",
    price: { USD: 50, INR: 3000 },
    points: ["1-hour technical interview", "Basic coding assessment", "Written feedback report", "Report within 48 hours", "Email support"],
  },
  {
    name: "Professional",
    fit: "A rounded view of skills and communication.",
    price: { USD: 80, INR: 5000 },
    points: ["1.5-hour interview", "Technical and soft skills", "Detailed written report", "Optional video recording", "Report within 24 hours", "One follow-up call"],
  },
  {
    name: "Enterprise",
    fit: "Several rounds, handled end to end.",
    price: { USD: 120, INR: 7500 },
    points: ["2-hour multi-round interview", "Technical, soft skills and culture fit", "Video recording included", "Same-day report", "Custom assessment criteria", "ATS integration", "Dedicated account manager"],
  },
];

export const formatPrice = (p: (typeof plans)[number], c: Currency) =>
  c === "USD" ? `$${p.price.USD}` : `₹${p.price.INR.toLocaleString("en-IN")}`;

export const comparison: [string, string, string, string][] = [
  ["Interview length", "1 hour", "1.5 hours", "2 hours"],
  ["Technical assessment", "Yes", "Yes", "Yes"],
  ["Soft skills assessment", "No", "Yes", "Yes"],
  ["Culture fit evaluation", "No", "No", "Yes"],
  ["Video recording", "No", "Optional", "Included"],
  ["Report turnaround", "48 hours", "24 hours", "Same day"],
  ["Follow-up calls", "No", "One", "Multiple"],
  ["ATS integration", "No", "No", "Yes"],
  ["Support", "Email", "Priority", "Account manager"],
];

export const homeFaqs: Faq[] = [
  {
    q: "What is interview outsourcing?",
    a: "Interview outsourcing means an outside team runs some of your candidate interviews for you. They ask structured questions, score each answer and send back a written report. You still choose who to hire. It is also called interview as a service.",
  },
  {
    q: "How much does an outsourced interview cost?",
    a: "ReucStack charges per interview: $50 for Starter, $80 for Professional and $120 for Enterprise. In India the prices are ₹3,000, ₹5,000 and ₹7,500. There is no monthly fee, and your first two interviews are free.",
  },
  {
    q: "How quickly can you start interviewing?",
    a: "We can usually start within 24 to 48 hours of receiving your job requirements and candidate details.",
  },
  {
    q: "What is in the interview report?",
    a: "Each report has a score for every competency, the candidate's answers that support it, specific feedback on technical and soft skills, and a hiring recommendation.",
  },
  {
    q: "Who makes the hiring decision?",
    a: "You do. ReucStack gives you scores, evidence and a recommendation. The final decision always stays with your team.",
  },
  {
    q: "Can you follow our own interview format?",
    a: "Yes. We adapt the questions, format and scoring to your role, your process and your values. Enterprise plans also include custom assessment criteria.",
  },
];

export const pricingFaqs: Faq[] = [
  { q: "How does ReucStack pricing work?", a: "You pay per interview we conduct. There are no monthly fees or setup fees. The three plans differ in interview length, depth of assessment and how quickly the report arrives." },
  { q: "Are the first two interviews really free?", a: "Yes. New clients get their first two interviews free, so you can judge the quality of the reports before paying." },
  { q: "Can I change plans?", a: "Yes, at any time. You are charged the rate of the plan used for each interview, so you can mix plans across roles." },
  { q: "What does turnaround time mean?", a: "It is the time between the end of the interview and the full written report reaching you: 48 hours on Starter, 24 hours on Professional and the same day on Enterprise." },
  { q: "Do you offer volume discounts?", a: "Yes. If you run 20 or more interviews a month, contact us for custom pricing." },
  { q: "What if I am not satisfied with an interview?", a: "Tell us. If an interview or report falls short, we conduct a replacement interview at no extra cost." },
  { q: "Do you integrate with our applicant tracking system?", a: "ATS integration is part of the Enterprise plan. Tell us which system you use and we will confirm how it connects." },
];

export const contactFaqs: Faq[] = [homeFaqs[2], homeFaqs[3], homeFaqs[5], pricingFaqs[5]];
