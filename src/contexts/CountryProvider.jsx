import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const CountriesContext = createContext();

function CountryProvider({ children }) {
    const [countries, setCountries] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Countries", (list) => {
            setCountries(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <CountriesContext.Provider value={countries}>
            {children}
        </CountriesContext.Provider>
    );
}

export default CountryProvider;
