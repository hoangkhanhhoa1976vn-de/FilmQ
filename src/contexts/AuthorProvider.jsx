import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const AuthorsContext = createContext();

function AuthorProvider({ children }) {
    const [data, setData] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Authors", (list) => {
            setData(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <AuthorsContext.Provider value={data}>
            {children}
        </AuthorsContext.Provider>
    );
}

export default AuthorProvider;
