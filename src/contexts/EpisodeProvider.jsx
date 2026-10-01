import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const EpisodesContext = createContext();

function EpisodeProvider({ children }) {
    const [data, setData] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Episodes", (list) => {
            setData(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <EpisodesContext.Provider value={data}>
            {children}
        </EpisodesContext.Provider>
    );
}

export default EpisodeProvider;
