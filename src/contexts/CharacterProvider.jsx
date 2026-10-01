import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const CharactersContext = createContext();

function CharacterProvider({ children }) {
    const [data, setData] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Characters", (list) => {
            setData(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <CharactersContext.Provider value={data}>
            {children}
        </CharactersContext.Provider>
    );
}

export default CharacterProvider;
