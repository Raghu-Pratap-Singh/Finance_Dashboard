'use client';
import { createContext, useEffect, useRef, useState } from 'react';
export const Context = createContext();


function ContextBOX({ children }) {
    let [transactions, setTransactions] = useState([
    {
        tno: 1,
        time: "12:30:34",
        amount: 250000,
        category: "Partnership profit",
        type: 1
    },
    {
        tno: 2,
        time: "09:15:10",
        amount: 1200,
        category: "Groceries",
        type: 0
    },
    {
        tno: 3,
        time: "14:45:22",
        amount: 5000,
        category: "Freelance work",
        type: 1
    },
    {
        tno: 4,
        time: "18:20:05",
        amount: 800,
        category: "Transport",
        type: 0
    }
]);


    let [role, setRole] = useState(0);
        // 0 -> Admin
        // 1 -> Viewer
    return (
        <Context.Provider value={{
            transactions,
            setTransactions,
            role, setRole
        }}>
            {children}
        </Context.Provider>
    );
}

export default ContextBOX;