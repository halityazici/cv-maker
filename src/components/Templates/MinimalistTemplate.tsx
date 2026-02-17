import { forwardRef } from 'react';
import { Typography, Divider, Row, Col } from 'antd';
import { useCV } from '../../context/CVContext';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const { Title, Text, Paragraph } = Typography;

const MinimalistTemplate = forwardRef<HTMLDivElement>((_, ref) => {
    const { t } = useTranslation();
    const { cvData } = useCV();
    const { personal, summary, experience, education, skills, settings } = cvData;

    const primaryColor = settings.primaryColor || '#001529';

    return (
        <div ref={ref} style={{ padding: '40px', fontFamily: 'Inter, sans-serif', color: '#333', lineHeight: 1.5 }}>
            {/* Header */}
            <div style={{ marginBottom: 20 }}>
                <Row align="middle" gutter={24} style={{ flexWrap: 'nowrap' }}>
                    <Col flex="auto">
                        <Title level={1} style={{ margin: 0, color: primaryColor, textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {personal.name}
                        </Title>
                        <Title level={4} style={{ margin: '4px 0 16px 0', fontWeight: 400, color: '#666' }}>
                            {personal.title}
                        </Title>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '14px', color: '#555' }}>
                            {personal.email && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Mail size={14} /> {personal.email}
                                </div>
                            )}
                            {personal.phone && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Phone size={14} /> {personal.phone}
                                </div>
                            )}
                            {personal.location && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <MapPin size={14} /> {personal.location}
                                </div>
                            )}
                            {personal.website && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Globe size={14} /> {personal.website}
                                </div>
                            )}
                        </div>
                    </Col>
                    {personal.avatar && (
                        <Col flex="0 0 120px">
                            <img
                                src={personal.avatar}
                                alt={personal.name}
                                style={{
                                    width: 120,
                                    height: 120,
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    border: `2px solid ${primaryColor}`
                                }}
                            />
                        </Col>
                    )}
                </Row>
            </div>

            <Divider style={{ margin: '16px 0', borderColor: primaryColor }} />

            {/* Summary */}
            {summary && (
                <div style={{ marginBottom: 24, breakInside: 'avoid' }}>
                    <Title level={5} style={{ color: primaryColor, marginBottom: 8 }}>{t('profile_uppercase')}</Title>
                    <Paragraph style={{ color: '#444' }}>{summary}</Paragraph>
                </div>
            )}

            {/* Experience */}
            {experience && experience.length > 0 && (
                <div style={{ marginBottom: 24 }}>
                    <Title level={5} style={{ color: primaryColor, marginBottom: 12 }}>{t('experience_uppercase')}</Title>
                    {experience.map((exp) => (
                        <div key={exp?.id || Math.random()} style={{ marginBottom: 16, breakInside: 'avoid' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                                <Text strong style={{ fontSize: '16px' }}>{exp?.role}</Text>
                                <Text type="secondary" style={{ fontSize: '14px' }}>{exp?.date}</Text>
                            </div>
                            <div style={{ fontSize: '14px', color: primaryColor, fontWeight: 500, marginBottom: 4 }}>
                                {exp?.company}
                            </div>
                            <Paragraph style={{ color: '#444', fontSize: '14px', whiteSpace: 'pre-line' }}>
                                {exp?.desc}
                            </Paragraph>
                        </div>
                    ))}
                </div>
            )}

            {/* Two Column Layout for Education and Skills */}
            <Row gutter={32}>
                <Col span={12}>
                    {education && education.length > 0 && (
                        <div>
                            <Title level={5} style={{ color: primaryColor, marginBottom: 12 }}>{t('education_uppercase')}</Title>
                            {education.map((edu) => (
                                <div key={edu?.id || Math.random()} style={{ marginBottom: 16, breakInside: 'avoid' }}>
                                    <Text strong style={{ display: 'block' }}>{edu?.school}</Text>
                                    <Text style={{ display: 'block' }}>{edu?.degree}</Text>
                                    <Text type="secondary" style={{ fontSize: '13px' }}>{edu?.date}</Text>
                                </div>
                            ))}
                        </div>
                    )}
                </Col>
                <Col span={12}>
                    {skills.length > 0 && (
                        <div style={{ breakInside: 'avoid' }}>
                            <Title level={5} style={{ color: primaryColor, marginBottom: 12 }}>{t('skills_uppercase')}</Title>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {skills.map((skill) => (
                                    <span
                                        key={skill.id}
                                        style={{
                                            background: '#f0f2f5',
                                            padding: '4px 10px',
                                            borderRadius: '4px',
                                            fontSize: '13px',
                                            color: '#333'
                                        }}
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </Col>
            </Row>
        </div>
    );
});

MinimalistTemplate.displayName = 'MinimalistTemplate';

export default MinimalistTemplate;
