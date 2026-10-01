import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const MoviesContext = createContext();

function MovieProvider({ children }) {
    const [data, setData] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Movies", (list) => {
            setData(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <MoviesContext.Provider value={data}>
            {children}
        </MoviesContext.Provider>
    );
}

export default MovieProvider;
