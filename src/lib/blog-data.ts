export interface BlogSection {
  heading: string;
  body: string[];
  list?: string[];
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  /** Direct answer shown at the top of the article, written to be quoted on its own. */
  answer: string;
  /** ISO dates */
  date: string;
  updated: string;
  tags: string[];
  sections: BlogSection[];
}

const updated = "2026-12-26";

export const blogPosts: BlogPost[] = [
  {
    title: "The complete guide to technical interviews",
    slug: "complete-guide-technical-interviews",
    excerpt: "How to plan, run and score a technical interview that tests the work and not the nerves.",
    answer:
      "A good technical interview tests the work the job involves, asks every candidate the same core questions, and scores answers against a scale written in advance. Pick three or four competencies, give each one a task, and write down evidence before you discuss the candidate.",
    date: "2024-12-15",
    updated,
    tags: ["Technical interviews", "Hiring"],
    sections: [
      {
        heading: "What should a technical interview measure?",
        body: [
          "Start from the first six months of the job. What will this person build, fix or decide? Turn that into three or four competencies. For a backend engineer they might be debugging, data modelling, API design and explaining trade-offs.",
          "If a question does not map to one of those competencies, cut it. Trivia about syntax tells you what someone memorised last week.",
        ],
      },
      {
        heading: "Which format should you use?",
        body: ["Each format shows you something different. Choose by competency, not by habit."],
        list: [
          "Live coding shows how someone breaks down a problem and responds to hints.",
          "System design shows how they weigh cost, reliability and time.",
          "Code review shows how they read, prioritise and give feedback.",
          "A walkthrough of past work shows depth, and which parts they really owned.",
        ],
      },
      {
        heading: "How do you score it fairly?",
        body: [
          "Write the scale before the first interview. For each competency, describe in one sentence what a weak, a solid and a strong answer looks like.",
          "During the interview, note what the candidate said or did. Score straight afterwards, alone, and compare with other interviewers only once everyone has written their scores. This keeps the loudest opinion from becoming the group's opinion.",
        ],
      },
      {
        heading: "What mistakes should you avoid?",
        body: ["Most weak technical interviews fail in the same few ways."],
        list: [
          "Using puzzles that have nothing to do with the job.",
          "Giving hints to some candidates and not to others.",
          "Letting one strong or weak answer colour every score.",
          "Leaving no time for the candidate's own questions.",
        ],
      },
    ],
  },
  {
    title: "5 soft skills every developer needs",
    slug: "5-soft-skills-every-developer-needs",
    excerpt: "The five soft skills worth testing in a developer interview, with a question for each one.",
    answer:
      "The five soft skills to look for in a developer are clear communication, asking for help early, taking feedback, estimating honestly and thinking about the user. Test each with a question about something that already happened, then ask at least two follow-ups.",
    date: "2024-12-12",
    updated,
    tags: ["Soft skills", "Developers"],
    sections: [
      {
        heading: "1. Explaining things clearly",
        body: [
          "Developers explain bugs, designs and delays to people who do not write code. Ask: “Tell me about a technical problem you had to explain to someone outside engineering.” Listen for whether they adjusted to the listener or simply simplified the words.",
        ],
      },
      {
        heading: "2. Asking for help early",
        body: [
          "Being stuck quietly is expensive. Ask: “When were you last blocked for more than a day, and what did you do?” A strong answer includes what they tried, when they asked and what they brought to the conversation.",
        ],
      },
      {
        heading: "3. Taking feedback",
        body: [
          "Ask: “Describe a code review comment you disagreed with.” You are not checking who was right. You want to hear that they understood the other view and could say what they changed, or why they did not.",
        ],
      },
      {
        heading: "4. Estimating honestly",
        body: [
          "Ask: “Tell me about an estimate you got badly wrong.” Look for when they noticed, who they told and what they do differently now. Someone who cannot recall one has probably not been tracking.",
        ],
      },
      {
        heading: "5. Thinking about the user",
        body: [
          "Ask: “What is something you built that people did not use as you expected?” Good answers mention how they found out and what changed as a result.",
        ],
      },
    ],
  },
  {
    title: "How to assess cultural fit in interviews",
    slug: "how-to-assess-cultural-fit-interviews",
    excerpt: "Culture fit is easy to judge badly. Here is how to turn it into something you can score.",
    answer:
      "To assess cultural fit fairly, replace the word “fit” with specific behaviours your team depends on, ask every candidate the same questions about those behaviours, and score the answers. Never score whether you would enjoy spending time with the person.",
    date: "2024-12-10",
    updated,
    tags: ["Culture fit", "Hiring"],
    sections: [
      {
        heading: "Why does “culture fit” go wrong?",
        body: [
          "Left undefined, culture fit becomes similarity. Interviewers favour people who share their background, humour or hobbies, and call it instinct. It feels like judgement and works like bias.",
        ],
      },
      {
        heading: "How do you define it properly?",
        body: ["Write down three or four behaviours that make people succeed on your team. Be specific enough that two interviewers would recognise the same thing."],
        list: [
          "Instead of “team player”: shares unfinished work and asks for comments.",
          "Instead of “ownership”: follows a problem past the edge of their own task.",
          "Instead of “fast-paced”: makes a decision with incomplete information and says so.",
        ],
      },
      {
        heading: "Which questions work?",
        body: [
          "Ask for real events. “Tell me about a time you disagreed with a decision and it went ahead anyway” will teach you more than “Are you comfortable with disagreement?”",
          "Describe your real working conditions too, including the awkward parts. Candidates can judge fit as well, and often more accurately than you can.",
        ],
      },
      {
        heading: "Should you look for fit or for something new?",
        body: [
          "Both. Agree on the behaviours that matter and then ask what the candidate brings that the team lacks. A team where everyone thinks alike will miss the same things together.",
        ],
      },
    ],
  },
  {
    title: "Remote interview best practices",
    slug: "remote-interview-best-practices",
    excerpt: "A practical checklist for running video interviews that are fair, focused and free of surprises.",
    answer:
      "Run a good remote interview by telling the candidate the format and tools in advance, testing the setup five minutes early, keeping to the same structure for everyone and agreeing a backup plan if the connection drops. Score the answers, never the camera or the background.",
    date: "2024-12-08",
    updated,
    tags: ["Remote interviews", "Hiring"],
    sections: [
      {
        heading: "What should you send before the interview?",
        body: ["Surprises test composure, not skill. Send these at least a day ahead."],
        list: [
          "Who will be there and what each person does.",
          "How long it lasts and what each part covers.",
          "Which tools you will use, with a link to try them.",
          "A phone number to call if something fails.",
          "Whether the call will be recorded, with a request for consent.",
        ],
      },
      {
        heading: "How should you open the call?",
        body: [
          "Take two minutes to check sound and screen sharing. Explain that you will be typing notes, so silence and looking away are not read as disinterest. Then repeat the plan for the session.",
        ],
      },
      {
        heading: "What changes on video?",
        body: [
          "Delay makes people talk over each other, so pause a little longer after each answer. Ask one question at a time and put complex prompts in the chat so the candidate can re-read them.",
          "For coding, let candidates use their own editor and share the screen if they prefer. You are testing how they think, not whether they know your tool.",
        ],
      },
      {
        heading: "How do you keep it fair?",
        body: [
          "Bandwidth, noise and shared homes are not competencies. If the connection was bad enough to affect an answer, repeat the question or reschedule, and note it on the scorecard.",
        ],
      },
    ],
  },
  {
    title: "The psychology of interview questions",
    slug: "psychology-interview-questions",
    excerpt: "Why some questions reveal how a person works, and why others only reveal how well they interview.",
    answer:
      "Interview questions work best when they ask about specific past behaviour or a realistic job task, and when every candidate gets the same ones. Research on hiring has consistently found that structured interviews predict job performance better than unstructured conversations.",
    date: "2024-12-05",
    updated,
    tags: ["Interview design", "Assessment"],
    sections: [
      {
        heading: "Why do structured interviews work better?",
        body: [
          "In a free-flowing chat, each candidate faces a different test. Structure removes that difference, so what remains is closer to the candidate's own ability.",
          "This is one of the steadier findings in hiring research. A 2022 review by Sackett and colleagues in the Journal of Applied Psychology ranked structured interviews among the strongest predictors of job performance.",
        ],
      },
      {
        heading: "Which biases affect interviewers most?",
        body: ["You cannot switch these off by knowing about them. You can design around them."],
        list: [
          "First impressions: an early opinion shapes how you hear everything after it.",
          "Halo effect: one excellent answer lifts unrelated scores.",
          "Similarity: we rate people like ourselves more highly.",
          "Contrast: an average candidate looks strong after a weak one.",
        ],
      },
      {
        heading: "What makes a question revealing?",
        body: [
          "“What is your greatest weakness?” has a rehearsed answer. “Walk me through the last thing you shipped that broke” does not. Specific questions about real events are harder to prepare and easier to check.",
          "The follow-up matters more than the opener. Ask what they did, what others did, and what happened next. Real memories have detail. Invented ones run out quickly.",
        ],
      },
      {
        heading: "How do you put this into practice?",
        body: [
          "Write your questions and scoring scale first. Score each answer before moving on to the next interview. Keep the quote that earned the score, so anyone reading later can see why you gave it.",
        ],
      },
    ],
  },
  {
    title: "Building diverse teams through inclusive hiring",
    slug: "building-diverse-teams-inclusive-hiring",
    excerpt: "Small changes to job posts, interviews and decisions that widen who gets a fair chance.",
    answer:
      "Inclusive hiring means removing barriers that have nothing to do with the job. List only true requirements, offer adjustments to every candidate, ask everyone the same questions, score independently and check at which stage different groups of candidates drop out.",
    date: "2024-12-03",
    updated,
    tags: ["Inclusive hiring", "Teams"],
    sections: [
      {
        heading: "Where does exclusion start?",
        body: [
          "Usually in the job post. Long lists of “nice to have” skills discourage capable people who take the list literally. Keep the requirements you would really reject someone for lacking, and move the rest to “you will learn”.",
        ],
      },
      {
        heading: "How do you make the interview inclusive?",
        body: ["Make the offer to everyone, so nobody has to single themselves out."],
        list: [
          "Ask every candidate whether they need any adjustments.",
          "Share the format and topics in advance.",
          "Offer several time slots, including outside office hours.",
          "Avoid idioms and local references that do not matter for the role.",
          "Use the same questions and the same scale for all.",
        ],
      },
      {
        heading: "How should the decision be made?",
        body: [
          "Collect written scores before any discussion. In the meeting, talk about evidence for each competency in turn. When someone says “I just have a feeling”, ask which answer it came from.",
        ],
      },
      {
        heading: "How do you know it is working?",
        body: [
          "Look at each stage separately. If the pool of applicants is varied but the final round is not, the problem sits somewhere between. Fix that stage first and measure again.",
        ],
      },
    ],
  },
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
