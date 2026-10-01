import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const FeaturesContext = createContext();

function FeatureProvider({ children }) {
    const [data, setData] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Features", (list) => {
            setData(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <FeaturesContext.Provider value={data}>
            {children}
        </FeaturesContext.Provider>
    );
}

export default FeatureProvider;
