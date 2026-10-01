import  { createContext, useEffect, useState } from 'react';
import { fetchDocumentsRealtime } from '../services/fibaseService';

export const AccountContext = createContext();

function AccountProvider({ children }) {
    const [accounts, setAccounts] = useState([]);
    useEffect(() => {
        const unsubscribe = fetchDocumentsRealtime("Accounts", (list) => {
            setAccounts(list);
        });
        return () => unsubscribe();
    }, []);
 
    return (
        <AccountContext.Provider value={accounts}>
            {children}
        </AccountContext.Provider>
    );
}

export default AccountProvider;
