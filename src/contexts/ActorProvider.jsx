import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const ActorsContext = createContext();

function ActorProvider({ children }) {
    const [actors, setActors] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Actors", (list) => {
            setActors(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <ActorsContext.Provider value={actors}>
            {children}
        </ActorsContext.Provider>
    );
}

export default ActorProvider;
