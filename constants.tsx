
import React from 'react';
import { Project, Experience, Skill, SocialLink } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Project Management ',
    description: 'Led a cross-functional team to successfully deliver a complex software project on time and within budget, resulting in a 20% increase in customer satisfaction.',
    tags: [ 'Project Planning', 'Time Management', 'Team Leadership'],
    image: '/Logo.jpeg',
    link: 'https://gammaprob.com'
  },
  {
    id: '2',
    title: 'Support Executive',
    description: 'Developed during my tenure at Dynamic Technosoft to automate common troubleshooting steps',
    tags: ['SQL', 'Report Engine', 'Technical Support', 'Problem Solving'],
    image: '/dynamic.jpg',
    link: 'public/dynamic.jpg'
  },
  {
    id: '3',
    title: 'Library Management System',
    description: 'Designed and implemented a full-stack library management system with user authentication, book inventory management, and borrowing history tracking.',
    tags: ['React.js', 'Bootstrap', 'Node.js', 'MongoDB'],
    image: '/kri.png',
    link: 'https://lms-2-tvgw.onrender.com/'
  },
   {
    id: '4',
    title: 'Blog Application',
    description: 'A simple blog application that allows users to create, edit, and delete posts. Implemented user authentication and a rich text editor for post creation.',
    tags: ['React.js', 'Bootstrap', 'Node.js', 'MongoDB'],
    image: '/port.png',
    link: 'https://blogapplication-belu.onrender.com/'
  }
];

export const EXPERIENCE: Experience[] = [
  {
    company: 'Gammasoft',
    role: 'Project Manager',
    period: 'December 2025 - Present',
    description: [
      'Orchestrate cross-functional teams to deliver high-impact software projects on time and within budget.',
      'Implement Agile methodologies and Scrum frameworks to increase sprint velocity by 20%.',
      'Manage stakeholder expectations and technical roadmaps for core product features.',
      'Bridging the gap between engineering requirements and business objectives.'
    ]
  },
  {
    company: 'Dynamic Technosoft Pvt Ltd',
    role: 'Technical Support Executive',
    period: 'August 2025 - December 2025',
    description: [
      'Provided expert-level technical support for enterprise software products.',
      'Diagnosed and resolved complex system-level issues across Windows and Linux environments.',
      'Authored comprehensive technical documentation and troubleshooting guides for the knowledge base.',
      'Worked closely with the QA team to reproduce and report critical software defects.'
    ]
  }
];

export const SKILLS: Skill[] = [
  {
    category: 'Management & Leadership',
    items: ['Project Management', 'Stakeholder Management', 'Risk Assessment', 'Resource Planning']
  },
  {
    category: 'Technical Stack',
    items: ['Problem Solving', 'SQL', 'System Troubleshooting']
  },
  {
    category: 'Full Stack',
    items: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB']
  },
  {
    category: 'Tools',
    items: ['Vercel', 'Netlify', 'GitHub']
  }

];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/itsmeujjwal', icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' },
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/ujjawal-kumar-thakur/', icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' },
  { platform: "Instagram", url: "https://www.instagram.com/ujjwal_thakur43?igsh=MXB3aTV1M2JjZ2h4Yg==", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.848 0 3.204-.012 3.584-.07 4.85-.148 3.252-1.691 4.771-4.919 4.919-1.265.058-1.645.069-4.848.069-3.204 0-3.584-.012-4.85-.07-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.848 0-3.204.012-3.584.07-4.85.148-3.252 1.691-4.771 4.919-4.919 1.265-.058 1.645-.069 4.848-.069zm0 5.838a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm4.406-1.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" },
  { platform: 'Facebook', url: 'https://www.facebook.com/ujjawalkumar.thakur.56', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' }
];

export const RESUME_URL = '/portfolio.pdf';
