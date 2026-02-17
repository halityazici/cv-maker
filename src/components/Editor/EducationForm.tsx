import React, { useMemo } from 'react';
import { Form, Input, Button, Card, DatePicker, Checkbox } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { useCV } from '../../context/CVContext';
import dayjs from 'dayjs';

import { useTranslation } from 'react-i18next';

const EducationForm: React.FC = () => {
    const { t } = useTranslation();
    const { cvData, updateSection } = useCV();
    const [form] = Form.useForm();

    const initialValues = useMemo(() => {
        return {
            education: cvData.education.map(edu => {
                let dateRange = [null, null] as [dayjs.Dayjs | null, dayjs.Dayjs | null];
                if (edu.date) {
                    const parts = edu.date.split(' - ');
                    if (parts.length === 2) {
                        const start = dayjs(parts[0], 'MMM YYYY');
                        const end = dayjs(parts[1], 'MMM YYYY');
                        if (start.isValid() && end.isValid()) {
                            dateRange = [start, end];
                        }
                    }
                }
                return {
                    ...edu,
                    date: dateRange
                };
            })
        };
    }, [cvData.education]);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleChange = (_: any, allValues: any) => {
        const education = allValues.education.map((edu: any) => {
            let dateStr = '';
            if (edu.date && Array.isArray(edu.date) && edu.date[0] && edu.date[1]) {
                dateStr = `${edu.date[0].format('MMM YYYY')} - ${edu.date[1].format('MMM YYYY')}`;
            }
            return {
                ...edu,
                date: dateStr
            };
        });
        updateSection('education', education);
    };

    React.useEffect(() => {
        form.setFieldsValue(initialValues);
    }, [initialValues, form]);

    return (
        <Card title={t('educationSectionTitle')} bordered={false}>
            <Form
                layout="vertical"
                form={form}
                initialValues={initialValues}
                onValuesChange={handleChange}
                autoComplete="off"
            >
                <Form.List name="education">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => (
                                <Card
                                    key={key}
                                    type="inner"
                                    title={`${t('education')} #${name + 1}`}
                                    extra={<MinusCircleOutlined onClick={() => remove(name)} />}
                                    style={{ marginBottom: 16 }}
                                >
                                    <Form.Item
                                        {...restField}
                                        name={[name, 'school']}
                                        label={t('school')}
                                        rules={[{ required: true, message: 'Missing school name' }]}
                                    >
                                        <Input placeholder="University of Tech" />
                                    </Form.Item>
                                    <Form.Item
                                        {...restField}
                                        name={[name, 'degree']}
                                        label={t('degree')}
                                        rules={[{ required: true, message: 'Missing degree' }]}
                                    >
                                        <Input placeholder="B.Sc. Computer Science" />
                                    </Form.Item>

                                    <Form.Item label={t('dateRange')} style={{ marginBottom: 0 }}>
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'date']}
                                            rules={[{ required: !form.getFieldValue(['education', name, 'skipDate']), message: 'Missing date range' }]}
                                            style={{ display: 'inline-block', width: 'calc(100% - 140px)' }}
                                        >
                                            <DatePicker.RangePicker picker="month" format="MMM YYYY" style={{ width: '100%' }} disabled={form.getFieldValue(['education', name, 'skipDate'])} />
                                        </Form.Item>
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'skipDate']}
                                            valuePropName="checked"
                                            style={{ display: 'inline-block', width: '140px', marginLeft: '8px' }}
                                        >
                                            <Checkbox onChange={() => form.validateFields([['education', name, 'date']])}>{t('skip')}</Checkbox>
                                        </Form.Item>
                                    </Form.Item>
                                </Card>
                            ))}
                            <Form.Item>
                                <Button type="dashed" onClick={() => {
                                    const currentEducation = form.getFieldValue('education') || [];
                                    const lastItem = currentEducation[currentEducation.length - 1];
                                    if (lastItem && (!lastItem.school || !lastItem.degree)) {
                                        form.validateFields();
                                        return;
                                    }
                                    add({ school: '', degree: '', date: [null, null], id: Date.now().toString() });
                                }} block icon={<PlusOutlined />}>
                                    {t('addEducation')}
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form>
        </Card>
    );
};

export default EducationForm;
