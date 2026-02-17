import React from 'react';
import { Form, Input, Button, Card, Space } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { useCV } from '../../context/CVContext';
import { useTranslation } from 'react-i18next';

const SkillsForm: React.FC = () => {
    const { t } = useTranslation();
    const { cvData, updateSection } = useCV();
    const [form] = Form.useForm();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleChange = (_: any, allValues: any) => {
        // allValues.skills is an array of objects { name: '...' }
        // We need to map it if we want to store it differently, but our schema supports {id, name}
        // For simplicity, let's just update as is.
        // But wait, the context expects {id, name}.
        // When adding from Form.List, new items might not have IDs. We should handle that in context or here.
        // For now, let's trust the form values, and if ID is missing, we can generate it or just rely on index if needed (though existing schema has ID).

        // Better approach:
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const skillsWithIds = allValues.skills?.map((skill: any, index: number) => ({
            id: skill.id || `skill-${Date.now()}-${index}`,
            name: skill.name
        })) || [];

        updateSection('skills', skillsWithIds);
    };

    React.useEffect(() => {
        form.setFieldsValue({ skills: cvData.skills });
    }, [cvData.skills, form]);

    return (
        <Card title={t('skillsSectionTitle')} bordered={false}>
            <Form
                layout="vertical"
                form={form}
                initialValues={{ skills: cvData.skills }}
                onValuesChange={handleChange}
                autoComplete="off"
            >
                <Form.List name="skills">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => (
                                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                    <Form.Item
                                        {...restField}
                                        name={[name, 'name']}
                                        rules={[{ required: true, message: 'Missing skill' }]}
                                        style={{ width: '100%' }} // Expanded width
                                    >
                                        <Input placeholder="e.g. React" />
                                    </Form.Item>
                                    <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red' }} />
                                </Space>
                            ))}
                            <Form.Item>
                                <Button type="dashed" onClick={() => {
                                    const currentSkills = form.getFieldValue('skills') || [];
                                    const lastItem = currentSkills[currentSkills.length - 1];
                                    if (lastItem && !lastItem.name) {
                                        form.validateFields();
                                        return;
                                    }
                                    add();
                                }} block icon={<PlusOutlined />}>
                                    {t('addSkill')}
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form>
        </Card>
    );
};

export default SkillsForm;
