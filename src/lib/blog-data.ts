export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
    bio: string;
  };
  featured: boolean;
  image?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Complete Guide to Technical Interviews",
    slug: "complete-guide-technical-interviews",
    excerpt: "Learn how to design effective technical interviews that accurately assess candidate skills while providing a positive experience.",
    content: "Full article content here...",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    tags: ["Technical Interviews", "Hiring", "Best Practices"],
    author: {
      name: "Sarah Johnson",
      avatar: "/images/authors/sarah.jpg",
      bio: "Senior Technical Interviewer with 8+ years of experience"
    },
    featured: true
  },
  {
    id: "2",
    title: "5 Soft Skills Every Developer Needs",
    slug: "5-soft-skills-every-developer-needs",
    excerpt: "Technical skills are important, but soft skills often determine long-term success. Here are the essential soft skills to look for.",
    content: "Full article content here...",
    date: "Dec 12, 2024",
    readTime: "6 min read",
    tags: ["Soft Skills", "Development", "Teamwork"],
    author: {
      name: "Mike Chen",
      avatar: "/images/authors/mike.jpg",
      bio: "Lead Developer and Interview Specialist"
    },
    featured: false
  },
  {
    id: "3",
    title: "How to Assess Cultural Fit in Interviews",
    slug: "how-to-assess-cultural-fit-interviews",
    excerpt: "Cultural fit is crucial for team success. Learn effective strategies to evaluate cultural alignment during the interview process.",
    content: "Full article content here...",
    date: "Dec 10, 2024",
    readTime: "7 min read",
    tags: ["Cultural Fit", "Team Building", "Hiring"],
    author: {
      name: "Emily Rodriguez",
      avatar: "/images/authors/emily.jpg",
      bio: "HR Director and Culture Expert"
    },
    featured: false
  },
  {
    id: "4",
    title: "Remote Interview Best Practices",
    slug: "remote-interview-best-practices",
    excerpt: "With remote work becoming the norm, here's how to conduct effective remote interviews that maintain quality and engagement.",
    content: "Full article content here...",
    date: "Dec 8, 2024",
    readTime: "5 min read",
    tags: ["Remote Work", "Interview Tips", "Technology"],
    author: {
      name: "David Kim",
      avatar: "/images/authors/david.jpg",
      bio: "Remote Work Specialist and Interview Coach"
    },
    featured: false
  },
  {
    id: "5",
    title: "The Psychology of Interview Questions",
    slug: "psychology-interview-questions",
    excerpt: "Understanding the psychology behind effective interview questions can help you get better insights from candidates.",
    content: "Full article content here...",
    date: "Dec 5, 2024",
    readTime: "9 min read",
    tags: ["Psychology", "Interview Design", "Assessment"],
    author: {
      name: "Dr. Lisa Wang",
      avatar: "/images/authors/lisa.jpg",
      bio: "Organizational Psychologist and Interview Expert"
    },
    featured: false
  },
  {
    id: "6",
    title: "Building Diverse Teams Through Inclusive Hiring",
    slug: "building-diverse-teams-inclusive-hiring",
    excerpt: "Learn how to create more inclusive hiring processes that help you build diverse, high-performing teams.",
    content: "Full article content here...",
    date: "Dec 3, 2024",
    readTime: "6 min read",
    tags: ["Diversity", "Inclusion", "Team Building"],
    author: {
      name: "Alex Thompson",
      avatar: "/images/authors/alex.jpg",
      bio: "Diversity & Inclusion Consultant"
    },
    featured: false
  }
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter(post => post.featured);
}

export function getRecentPosts(limit: number = 6): BlogPost[] {
  return blogPosts.slice(0, limit);
}

export function getPostsByTag(tag: string): BlogPost[] {
  return blogPosts.filter(post => post.tags.includes(tag));
}
