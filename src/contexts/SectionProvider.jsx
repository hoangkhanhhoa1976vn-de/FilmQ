import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const SectionsContext = createContext();

function SectionProvider({ children }) {
    const [data, setData] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Sections", (list) => {
            setData(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <SectionsContext.Provider value={data}>
            {children}
        </SectionsContext.Provider>
    );
}

export default SectionProvider;
