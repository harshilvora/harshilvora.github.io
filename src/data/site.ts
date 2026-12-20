// Everything personal on the site lives here, so edits don't mean hunting through pages.
// Facts must match cv.md. Don't add claims here that the CV can't back up.

export const site = {
  name: 'Harshil Vora',
  url: 'https://harshilvora.github.io',
  title: 'Harshil Vora',
  description:
    'Software engineer with 8+ years building distributed, event-driven systems in financial services and global enterprise platforms.',
  headline: 'I build the systems other systems depend on.',
  lede:
    'Software engineer with 8+ years building distributed, event-driven systems in financial services and global enterprise platforms. I lead projects end to end, work in whatever language the problem calls for, and use AI tooling as part of how I ship.',
  links: {
    email: 'harshilvora25@gmail.com',
    github: 'https://github.com/harshilvora',
    // TODO: add your LinkedIn profile URL. Left empty, the link is hidden.
    linkedin: '',
  },
};

export type Skill = {
  label:string;
  depth: number;
  deep?: boolean
  note?: string // where I've used it; must be backed by cv.md
}

// The "M-shaped" chart: two deep peaks among broader skills.
// Heights are a self-assessment (0-100), not a benchmark. Adjust freely.
export const skills: Skill[] = [
  { label: 'Java & Spring', depth: 82, note: 'Java 21, Spring Boot and Spring Batch services at Capital One; Spring Boot microservices at Dell.' },
  { label: 'Go', depth: 50, note: 'A Go serverless platform on AWS Lambda at Capital One, owned end to end.' },
  { label: 'Distributed systems', depth: 100, deep: true, note: 'Event-driven integrations, a monolith-to-microservice migration, and circuit breakers and fail-closed startup for sensitive data.' },
  { label: 'Event streaming', depth: 72, note: 'Kafka at Capital One; RabbitMQ and IBM MQ at Dell.' },
  { label: 'AWS & IaC', depth: 60, note: 'Multi-region infrastructure in AWS CDK, replacing static Helm charts with reviewed, testable infra PRs.' },
  { label: 'PostgreSQL', depth: 70, note: 'Introduced the Personal Loans organization’s first production cloud-native PostgreSQL and owned its schema and tuning.' },
  { label: 'Technical leadership', depth: 94, deep: true, note: 'Led a dual-system integration through a corporate merger; set database standards other teams adopted; mentored engineers.' },
  { label: 'AI-assisted engineering', depth: 60, note: 'Spec-driven development with OpenSpec, custom agent skills and CI quality gates; one delivery cut from 6 to 2 months.' },
  { label: 'React & TypeScript', depth: 40, note: 'React front ends for Discover Personal Loans pages and a Dell data-quality dashboard. This site is in TypeScript.' },
];

// Short, resume-backed background. The site complements the resume, so this stays brief.
export const background: { org: string; role: string; years: string; summary: string }[] = [
  {
    org: 'Capital One (Discover Financial Services)',
    role: 'Principal Associate, Software Engineering',
    years: '2023 to now',
    summary:
      'Go serverless event platform on AWS with SQS/Lambda; Java 21 and Spring Boot services through a corporate merger; replaced a monolithic batch service with a cloud-native microservice; introduced the organization’s first production cloud-native PostgreSQL.',
  },
  {
    org: 'Carnegie Mellon University, Heinz College',
    role: 'Master of Information Systems Management, Highest Distinction',
    years: '2023',
    summary: '',
  },
  {
    org: 'Dell Technologies',
    role: 'Senior Software Engineer',
    years: '2017 to 2022',
    summary:
      'High-throughput order-status services on Scala, Elasticsearch and RabbitMQ with sub-100ms search; technical lead for a greenfield data-quality framework and its React dashboard.',
  },
];
