import React from 'react';
import { Tabs } from 'antd';
import { User, Briefcase, GraduationCap, Code } from 'lucide-react';
import PersonalForm from './PersonalForm';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import SkillsForm from './SkillsForm';

import { useTranslation } from 'react-i18next';

const EditorPanel: React.FC = () => {
    const { t } = useTranslation();
    const items = [
        {
            key: '1',
            label: (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <User size={16} /> {t('personal')}
                </span>
            ),
            children: <PersonalForm />,
        },
        {
            key: '2',
            label: (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Briefcase size={16} /> {t('experience')}
                </span>
            ),
            children: <ExperienceForm />,
        },
        {
            key: '3',
            label: (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <GraduationCap size={16} /> {t('education')}
                </span>
            ),
            children: <EducationForm />,
        },
        {
            key: '4',
            label: (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Code size={16} /> {t('skills')}
                </span>
            ),
            children: <SkillsForm />,
        },
    ];

    return (
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px', minHeight: '100%', width: '100%', overflow: 'hidden' }}>
            <Tabs defaultActiveKey="1" items={items} />
        </div>
    );
};

export default EditorPanel;
