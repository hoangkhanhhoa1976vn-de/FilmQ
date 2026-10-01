import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const MovieTypesContext = createContext();

function MovieTypeProvider({ children }) {
    const [movieTypes, setMovieTypes] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("MovieTypes", (list) => {
            setMovieTypes(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <MovieTypesContext.Provider value={movieTypes}>
            {children}
        </MovieTypesContext.Provider>
    );
}

export default MovieTypeProvider;
