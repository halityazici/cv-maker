import React from 'react';
import { Layout, Row, Col, Typography, Button, Grid } from 'antd';
import EditorPanel from '../Editor/EditorPanel';
import PreviewPanel from '../Preview/PreviewPanel';
import { FileText } from 'lucide-react';

const { Header, Content } = Layout;
const { Title } = Typography;

import LanguageSwitcher from '../Common/LanguageSwitcher';
import { useTranslation } from 'react-i18next';

import { useCV } from '../../context/CVContext';

const MainLayout: React.FC = () => {
    const { t } = useTranslation();
    const { resetData } = useCV();
    const screens = Grid.useBreakpoint();

    const isMobile = !screens.md; // True if screen is smaller than 'md' (768px)

    return (
        <Layout style={{ minHeight: '100vh', overflowX: 'hidden', width: '100%' }}>
            <Header style={{
                display: 'flex',
                flexDirection: isMobile ? 'column' : 'row',
                alignItems: isMobile ? 'flex-start' : 'center',
                background: '#001529',
                padding: isMobile ? '12px 16px' : '0 16px',
                height: 'auto',
                minHeight: '64px',
                justifyContent: 'space-between',
                gap: isMobile ? '12px' : '0'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', width: isMobile ? '100%' : 'auto', justifyContent: isMobile ? 'space-between' : 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <FileText color="white" size={24} style={{ marginRight: 12 }} />
                        <Title level={4} style={{ color: 'white', margin: 0, fontSize: isMobile ? '1rem' : '1.2rem', whiteSpace: 'nowrap' }}>
                            {t('appTitle')}
                        </Title>
                    </div>
                    {/* On mobile, we can put the language switcher here or keep it below. Let's keep actions together below for better touch targets. */}
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: isMobile ? '100%' : 'auto',
                    justifyContent: isMobile ? 'space-between' : 'flex-end',
                    padding: isMobile ? '0' : '12px 0'
                }}>
                    <Button type="text" danger size="small" onClick={resetData}>
                        {t('resetData')}
                    </Button>
                    <LanguageSwitcher />
                </div>
            </Header>
            <Content style={{
                padding: '16px',
                height: isMobile ? 'auto' : 'calc(100vh - 64px)',
                overflow: isMobile ? 'visible' : 'hidden',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <Row gutter={[24, 24]} style={{ height: '100%', overflow: isMobile ? 'visible' : 'hidden' }}>
                    <Col xs={24} md={12} lg={10} style={{
                        height: isMobile ? 'auto' : '100%',
                        overflowY: isMobile ? 'visible' : 'auto',
                        paddingBottom: '20px',
                        minWidth: 0
                    }}>
                        <EditorPanel />
                    </Col>
                    <Col xs={24} md={12} lg={14} style={{
                        height: isMobile ? 'auto' : '100%',
                        overflowY: isMobile ? 'visible' : 'auto',
                        paddingBottom: '20px',
                        minWidth: 0
                    }}>
                        <PreviewPanel />
                    </Col>
                </Row>
            </Content>
        </Layout>
    );
};

export default MainLayout;
