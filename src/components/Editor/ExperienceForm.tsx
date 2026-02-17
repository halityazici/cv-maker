import React, { useMemo } from 'react';
import { Form, Input, Button, Card, DatePicker, Checkbox } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { useCV } from '../../context/CVContext';
import dayjs from 'dayjs';

import { useTranslation } from 'react-i18next';

const { TextArea } = Input;

const ExperienceForm: React.FC = () => {
    const { t } = useTranslation();
    const { cvData, updateSection } = useCV();
    const [form] = Form.useForm();

    // Transform stored string dates back to dayjs objects for the form
    const initialValues = useMemo(() => {
        return {
            experience: cvData.experience.map(exp => {
                let dateRange = [null, null] as [dayjs.Dayjs | null, dayjs.Dayjs | null];
                if (exp.date) {
                    const parts = exp.date.split(' - ');
                    if (parts.length === 2) {
                        const start = dayjs(parts[0], 'MMM YYYY');
                        const end = dayjs(parts[1], 'MMM YYYY');
                        if (start.isValid() && end.isValid()) {
                            dateRange = [start, end];
                        }
                    }
                }
                return {
                    ...exp,
                    date: dateRange
                };
            })
        };
    }, [cvData.experience]);

    // Update form when initialValues change (e.g. on mount or reset)
    // Note: Form initialValues only works on first render. We need to reset if data changes externally?
    // Actually, since this is the editor, we mainly push changes out.
    // But if we reload page, we need this transformation.

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleChange = (_: any, allValues: any) => {
        const experience = allValues.experience.map((exp: any) => {
            let dateStr = '';
            if (exp.date && Array.isArray(exp.date) && exp.date[0] && exp.date[1]) {
                dateStr = `${exp.date[0].format('MMM YYYY')} - ${exp.date[1].format('MMM YYYY')}`;
            }
            return {
                ...exp,
                date: dateStr
            };
        });
        updateSection('experience', experience);
    };

    React.useEffect(() => {
        form.setFieldsValue(initialValues);
    }, [initialValues, form]);

    return (
        <Card title={t('experienceSectionTitle')} bordered={false}>
            <Form
                layout="vertical"
                form={form}
                initialValues={initialValues}
                onValuesChange={handleChange}
                autoComplete="off"
            >
                <Form.List name="experience">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => (
                                <Card
                                    key={key}
                                    type="inner"
                                    title={`${t('experience')} #${name + 1}`}
                                    extra={<MinusCircleOutlined onClick={() => remove(name)} />}
                                    style={{ marginBottom: 16 }}
                                >
                                    <Form.Item
                                        {...restField}
                                        name={[name, 'company']}
                                        label={t('companyName')}
                                        rules={[{ required: true, message: 'Missing company name' }]}
                                    >
                                        <Input placeholder="Tech Corp" />
                                    </Form.Item>
                                    <Form.Item
                                        {...restField}
                                        name={[name, 'role']}
                                        label={t('jobTitle')}
                                        rules={[{ required: true, message: 'Missing job title' }]}
                                    >
                                        <Input placeholder="Senior Developer" />
                                    </Form.Item>

                                    <Form.Item label={t('dateRange')} style={{ marginBottom: 0 }}>
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'date']}
                                            rules={[{ required: !form.getFieldValue(['experience', name, 'skipDate']), message: 'Missing date range' }]}
                                            style={{ display: 'inline-block', width: 'calc(100% - 140px)' }}
                                        >
                                            <DatePicker.RangePicker picker="month" format="MMM YYYY" style={{ width: '100%' }} disabled={form.getFieldValue(['experience', name, 'skipDate'])} />
                                        </Form.Item>
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'skipDate']}
                                            valuePropName="checked"
                                            style={{ display: 'inline-block', width: '140px', marginLeft: '8px' }}
                                        >
                                            <Checkbox onChange={() => form.validateFields([['experience', name, 'date']])}>{t('skip')}</Checkbox>
                                        </Form.Item>
                                    </Form.Item>
                                    <Form.Item
                                        {...restField}
                                        name={[name, 'desc']}
                                        label={t('description')}
                                    >
                                        <TextArea rows={4} placeholder="Describe your responsibilities and achievements..." />
                                    </Form.Item>
                                </Card>
                            ))}
                            <Form.Item>
                                <Button type="dashed" onClick={() => {
                                    const currentExperience = form.getFieldValue('experience') || [];
                                    const lastItem = currentExperience[currentExperience.length - 1];
                                    if (lastItem && (!lastItem.company || !lastItem.role)) {
                                        // You could add a message here but for now just preventing add is enough
                                        // Or better, trigger validation to show errors on empty fields
                                        form.validateFields();
                                        return;
                                    }
                                    add({ company: '', role: '', date: [null, null], desc: '', id: Date.now().toString() });
                                }} block icon={<PlusOutlined />}>
                                    {t('addExperience')}
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form>
        </Card>
    );
};

export default ExperienceForm;
