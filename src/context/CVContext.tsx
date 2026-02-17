import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { type CVData, initialCVData } from '../types';
import { testCVData } from '../testData';

interface CVContextType {
    cvData: CVData;
    updateCVData: (newData: Partial<CVData>) => void;
    updateSection: <K extends keyof CVData>(section: K, value: CVData[K]) => void;
    resetData: () => void;
    loadTestData: () => void;
}

const CVContext = createContext<CVContextType | undefined>(undefined);

export const CVProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cvData, setCvData] = useState<CVData>(initialCVData);

    // Removed localStorage persistence as requested
    // useEffect(() => {
    //    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cvData));
    // }, [cvData]);

    const updateCVData = (newData: Partial<CVData>) => {
        setCvData((prev) => ({ ...prev, ...newData }));
    };

    const updateSection = <K extends keyof CVData>(section: K, value: CVData[K]) => {
        setCvData((prev) => ({ ...prev, [section]: value }));
    };

    const resetData = () => {
        setCvData(initialCVData);
    };

    const loadTestData = () => {
        setCvData(testCVData);
    };

    return (
        <CVContext.Provider value={{ cvData, updateCVData, updateSection, resetData, loadTestData: loadTestData }}>
            {children}
        </CVContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCV = () => {
    const context = useContext(CVContext);
    if (!context) {
        throw new Error('useCV must be used within a CVProvider');
    }
    return context;
};
