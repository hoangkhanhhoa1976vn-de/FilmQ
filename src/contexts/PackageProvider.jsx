import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const PackagesContext = createContext();

function PackageProvider({ children }) {
    const [data, setData] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Packages", (list) => {
            setData(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <PackagesContext.Provider value={data}>
            {children}
        </PackagesContext.Provider>
    );
}

export default PackageProvider;
