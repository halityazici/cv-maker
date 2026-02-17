import React, { useRef } from 'react';
import { Card, Button } from 'antd';
import { Download } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import MinimalistTemplate from '../Templates/MinimalistTemplate';

import { useTranslation } from 'react-i18next';

const PreviewPanel: React.FC = () => {
    const { t } = useTranslation();
    const componentRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: 'My-Resume',
    });

    return (
        <Card
            title={t('livePreview')}
            extra={
                <Button type="primary" icon={<Download size={16} />} onClick={() => handlePrint()}>
                    {t('downloadPdf')}
                </Button>
            }
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
            bodyStyle={{ flex: 1, overflowY: 'auto', background: '#e6e6e6', padding: '24px' }}
        >
            <div style={{ width: '100%', overflowX: 'auto' }}>
                <div style={{
                    width: '210mm',
                    minHeight: '297mm',
                    height: 'max-content',
                    background: 'white',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    transformOrigin: 'top center',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                }}>
                    <MinimalistTemplate ref={componentRef} />
                </div>
            </div>
        </Card>
    );
};

export default PreviewPanel;
