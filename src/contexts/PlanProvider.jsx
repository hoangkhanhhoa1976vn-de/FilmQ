import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const PlansContext = createContext();

function PlanProvider({ children }) {
    const [plans, setPlans] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Plans", (list) => {
            setPlans(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <PlansContext.Provider value={plans}>
            {children}
        </PlansContext.Provider>
    );
}

export default PlanProvider;
