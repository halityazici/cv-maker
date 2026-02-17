import React, { useState, useCallback } from 'react';
import { Upload, Modal, Slider } from 'antd';
import Cropper from 'react-easy-crop';
import { User } from 'lucide-react';
import { getCroppedImg } from './cropUtils.ts'; // We'll need this utility
import { useTranslation } from 'react-i18next';

interface AvatarUploadProps {
    value?: string;
    onChange?: (value: string) => void;
}

const AvatarUpload: React.FC<AvatarUploadProps> = ({ value, onChange }) => {
    const { t } = useTranslation();
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const onCropComplete = useCallback((_croppedArea: any, croppedAreaPixels: any) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const onFileChange = async (info: any) => {
        if (info.file.status === 'done' || info.file.originFileObj) {
            const file = info.file.originFileObj || info.file;
            const reader = new FileReader();
            reader.addEventListener('load', () => {
                setImageSrc(reader.result as string);
                setIsModalOpen(true);
            });
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        try {
            if (imageSrc && croppedAreaPixels) {
                const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
                onChange?.(croppedImage);
                setIsModalOpen(false);
                setImageSrc(null);
            }
        } catch (e) {
            console.error(e);
        }
    };

    const dummyRequest = ({ onSuccess }: any) => {
        setTimeout(() => {
            onSuccess("ok");
        }, 0);
    };

    return (
        <div>
            <Upload
                accept="image/*"
                customRequest={dummyRequest}
                onChange={onFileChange}
                showUploadList={false}
            >
                {value ? (
                    <img
                        src={value}
                        alt="Avatar"
                        style={{
                            width: 100,
                            height: 100,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            cursor: 'pointer',
                            border: '1px solid #d9d9d9'
                        }}
                    />
                ) : (
                    <div style={{
                        width: 100,
                        height: 100,
                        borderRadius: '50%',
                        background: '#f0f0f0',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        border: '1px solid #d9d9d9',
                        color: '#999'
                    }}>
                        <User size={40} />
                        <span style={{ fontSize: '11px', marginTop: '4px', textAlign: 'center', lineHeight: '1.2', padding: '0 4px' }}>{t('uploadPhoto')}</span>
                    </div>
                )}
            </Upload>

            <Modal
                title={t('editPhoto')}
                open={isModalOpen}
                onOk={handleSave}
                onCancel={() => setIsModalOpen(false)}
                width={400}
                okText={t('save')}
                cancelText={t('cancel')}
            >
                <div style={{ position: 'relative', width: '100%', height: 300 }}>
                    <Cropper
                        image={imageSrc || ''}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        onCropChange={setCrop}
                        onCropComplete={onCropComplete}
                        onZoomChange={setZoom}
                        cropShape="round"
                        showGrid={false}
                    />
                </div>
                <div style={{ marginTop: 16 }}>
                    <label>{t('zoom')}</label>
                    <Slider
                        min={1}
                        max={3}
                        step={0.1}
                        value={zoom}
                        onChange={setZoom}
                    />
                </div>
            </Modal>
        </div>
    );
};

export default AvatarUpload;
