import type { CVData } from './types';

export const testCVData: CVData = {
    personal: {
        name: 'Jane Doe',
        title: 'Senior Full Stack Engineer',
        email: 'jane.doe@example.com',
        phone: '+1 (555) 123-4567',
        website: 'janedoe.tech',
        location: 'San Francisco, CA',
        avatar: 'https://i.pravatar.cc/300'
    },
    summary: 'Innovative and performance-driven Full Stack Engineer with 8+ years of experience designing and developing scalable web applications. Proficient in the MERN stack and cloud technologies. Passionate about clean code, user experience, and mentoring junior developers.',
    experience: [
        {
            id: 'exp1',
            company: 'Tech Giants Inc.',
            role: 'Lead Developer',
            date: '2022 - Present',
            desc: 'Spearheaded the migration of legacy monolith to microservices architecture, improving system reliability by 40%. Mentored a team of 5 developers.'
        },
        {
            id: 'exp2',
            company: 'Startup Hub',
            role: 'Frontend Specialist',
            date: '2019 - 2022',
            desc: 'Developed responsive and accessible UI components using React and Ant Design. Reduced page load time by 30% through optimization techniques.'
        },
        {
            id: 'exp3',
            company: 'Web Solutions LLC',
            role: 'Junior Web Developer',
            date: '2017 - 2019',
            desc: 'Collaborated with designers to implement pixel-perfect landing pages. Maintained and updated client websites.'
        }
    ],
    education: [
        {
            id: 'edu1',
            school: 'Stanford University',
            degree: 'M.S. Computer Science',
            date: '2015 - 2017'
        },
        {
            id: 'edu2',
            school: 'University of California, Berkeley',
            degree: 'B.S. Electrical Engineering and Computer Science',
            date: '2011 - 2015'
        }
    ],
    skills: [
        { id: 'skill1', name: 'React' },
        { id: 'skill2', name: 'Node.js' },
        { id: 'skill3', name: 'TypeScript' },
        { id: 'skill4', name: 'GraphQL' },
        { id: 'skill5', name: 'AWS' },
        { id: 'skill6', name: 'Docker' },
        { id: 'skill7', name: 'CI/CD' },
        { id: 'skill8', name: 'Agile/Scrum' }
    ],
    settings: {
        theme: 'modern',
        primaryColor: '#1890ff'
    }
};
