export interface CVPersonal {
  name: string;
  title: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  avatar?: string;
}

export interface CVExperience {
  id: string;
  company: string;
  role: string;
  date: string;
  desc: string;
}

export interface CVEducation {
  id: string;
  school: string;
  degree: string;
  date: string;
}

export interface CVSkill {
  id: string;
  name: string;
}

export interface CVSettings {
  theme: 'modern' | 'classic';
  primaryColor: string;
}

export interface CVData {
  personal: CVPersonal;
  summary: string;
  experience: CVExperience[];
  education: CVEducation[];
  skills: CVSkill[];
  settings: CVSettings;
}

export const initialCVData: CVData = {
  personal: {
    name: 'John Doe',
    title: 'Software Engineer',
    email: 'john@example.com',
    phone: '+1 234 567 890',
    website: 'linkedin.com/in/johndoe',
    location: 'New York, USA',
  },
  summary: 'Experienced software engineer with a focus on React and modern web technologies.',
  experience: [
    {
      id: '1',
      company: 'Tech Corp',
      role: 'Senior Developer',
      date: '2020 - Present',
      desc: 'Leading the frontend team and building scalable web applications.',
    },
  ],
  education: [
    {
      id: '1',
      school: 'University of Tech',
      degree: 'B.Sc. Computer Science',
      date: '2016 - 2020',
    },
  ],
  skills: [
    { id: '1', name: 'React' },
    { id: '2', name: 'TypeScript' },
    { id: '3', name: 'Ant Design' },
  ],
  settings: {
    theme: 'modern',
    primaryColor: '#001529',
  },
};
