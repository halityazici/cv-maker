import React from 'react';
import { Form, Input, Card } from 'antd';
import { useCV } from '../../context/CVContext';
import AvatarUpload from './AvatarUpload';

import { useTranslation } from 'react-i18next';

const PersonalForm: React.FC = () => {
    const { t } = useTranslation();
    const { cvData, updateSection } = useCV();
    const [form] = Form.useForm();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleValuesChange = (_: any, allValues: any) => {
        updateSection('personal', allValues);
    };

    React.useEffect(() => {
        form.setFieldsValue(cvData.personal);
    }, [cvData.personal, form]);

    return (
        <Card title={t('personal')} bordered={false}>
            <Form
                layout="vertical"
                form={form}
                initialValues={cvData.personal}
                onValuesChange={handleValuesChange}
            >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
                    <Form.Item name="avatar" noStyle>
                        <AvatarUpload />
                    </Form.Item>
                </div>

                <Form.Item label={t('fullName')} name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
                    <Input placeholder="John Doe" />
                </Form.Item>

                <Form.Item label={t('jobTitle')} name="title" rules={[{ required: true, message: 'Please enter job title' }]}>
                    <Input placeholder="Software Engineer" />
                </Form.Item>

                <Form.Item label={t('email')} name="email" rules={[{ required: true, type: 'email', message: 'Please enter valid email' }]}>
                    <Input placeholder="john@example.com" />
                </Form.Item>

                <Form.Item label={t('phone')} name="phone">
                    <Input placeholder="+1 234 567 890" />
                </Form.Item>
                <Form.Item label={t('location')} name="location">
                    <Input placeholder="New York, USA" />
                </Form.Item>
                <Form.Item label={t('website')} name="website">
                    <Input placeholder="linkedin.com/in/johndoe" />
                </Form.Item>
            </Form>
        </Card>
    );
};

export default PersonalForm;
