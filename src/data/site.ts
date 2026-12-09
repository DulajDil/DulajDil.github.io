// Everything the page says lives here, so updating the site means editing this file.

export const profile = {
  name: 'Dulaj Appuhamy',
  role: 'Full-stack software engineer',
  location: 'Brisbane, Australia',
  intro:
    'I build web apps and the systems behind them, from React front ends to Node.js APIs and serverless backends on AWS.',
  links: {
    github: 'https://github.com/DulajDil',
    linkedin: 'https://www.linkedin.com/in/dulajappuhamy/',
    youtube: 'https://www.youtube.com/@dulagaming47',
  },
};

export const about = [
  'I work across the whole stack: React and Vue on the front end, TypeScript and Node.js APIs on the back end, and AWS serverless underneath. At work that includes integrations between HR and payroll systems, and the dashboards teams use to run them.',
  'Outside work I build my own AWS projects, contribute to open source, and stream games on YouTube.',
];

export type Project = {
  name: string;
  summary: string;
  points: string[];
  stack: string[];
  repo: string;
};

export const projects: Project[] = [
  {
    name: 'Motivational Reel Pipeline',
    summary:
      'A serverless pipeline that writes, illustrates, renders, schedules and publishes short videos to Instagram and Facebook.',
    points: [
      'Step Functions orchestrates each stage, from script to published Reel',
      'Idempotent and retry-safe, and dry-run by default',
      '133 tests',
    ],
    stack: ['TypeScript', 'AWS CDK', 'Step Functions', 'Lambda', 'FFmpeg', 'Bedrock'],
    repo: 'https://github.com/DulajDil/motivational-reel-pipeline',
  },
  {
    name: 'Skill Studio',
    summary:
      'A local web app for creating, browsing and installing Claude Code skills, with the 18 skills I use every day.',
    points: [
      'React client and Express API that work directly with your skill files',
      'One-click install of a bundled starter set',
      'A console for building and running multi-step agent workflows',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Express'],
    repo: 'https://github.com/DulajDil/claude-skill-studio',
  },
  {
    name: 'Vision Cam Chat',
    summary:
      'Take a photo with your webcam and chat with an AI about what it sees, using Amazon Bedrock or OpenAI.',
    points: [
      'Express API with a provider layer for Bedrock and OpenAI',
      'Images kept in memory only, and API keys never stored',
    ],
    stack: ['TypeScript', 'Node.js', 'Express', 'Amazon Bedrock', 'OpenAI'],
    repo: 'https://github.com/DulajDil/vision-cam-chat',
  },
  {
    name: 'AWS Access Key Automation',
    summary:
      'Rotates IAM access keys in an AWS account automatically, and emails each user when something changes.',
    points: [
      'A new key at 90 days, saved in Secrets Manager; the old key deactivated at 100 days',
      'Runs on an EventBridge schedule',
    ],
    stack: ['AWS CDK', 'Lambda', 'EventBridge', 'Secrets Manager', 'SES'],
    repo: 'https://github.com/DulajDil/AWS_CDK_AccessKeys_Automation',
  },
];

export const skills: { area: string; items: string[] }[] = [
  { area: 'Languages', items: ['TypeScript', 'JavaScript', 'Python'] },
  { area: 'Frontend', items: ['React', 'Vue.js', 'React Native'] },
  { area: 'Backend', items: ['Node.js', 'REST APIs', 'OAuth2 / JWT'] },
  {
    area: 'AWS',
    items: ['Lambda', 'API Gateway', 'Step Functions', 'EventBridge', 'DynamoDB', 'S3', 'Cognito', 'CDK'],
  },
  { area: 'AI', items: ['Amazon Bedrock', 'OpenAI', 'RAG'] },
];
