'use client'
import React, { useEffect, useState, useRef, useContext } from "react";
import gsap from "gsap";
import { Context } from '@/app/ContextAPI/Tools';
function Nav() {
    let { transactions, setTransactions, role, setRole } = useContext(Context);
    // format of transactions will be {date:"", amount : int, Category : "",  color : green(1) if income else red(0)}
    let [appear, setAppear] = useState(0);
    // 0 -> make the transactions manager part disappear
    // 1 -> make the transactions manager part appear

    let [mode, setMode] = useState(0);
    // 0 -> dark
    // 1 -> light

    useEffect(() => {
        const root = document.documentElement;

        if (mode === 1) {
            root.setAttribute("data-theme", "light");
        } else {
            root.removeAttribute("data-theme");
        }
    }, [mode]);

    // this functions adds a new transactions
    function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        const newTransaction = {
            tno: Number(data.tno),
            time: data.time + ":00",
            amount: Number(data.amount),
            category: data.Category,
            type: Number(data.type)
        };

        setTransactions(prev => [...prev, newTransaction]);
        let old_val = appear;
        setAppear(Math.abs(old_val - 1));
    }
    // this functions edits an nld transactions
    function handleUpdate(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        
       
        

        
        if (data.tno > transactions.length || data.tno<1) {
            let old_val = appear;
            setAppear(Math.abs(old_val - 1));
            alert("No such transaction exists")
            return;

        } else {
            // update with new_values
            const i = Number(data.tno) - 1; // convert tno to 0-based index

        setTransactions(prev =>
            prev.map((t, index) =>
                index === i
                    ? {
                        ...t, // keep old values as fallback
                        time: data.time ? data.time + ":00" : t.time,
                        amount: data.amount ? Number(data.amount) : t.amount,
                        category: data.Category ? data.Category : t.category,
                        type: data.type !== "" ? Number(data.type) : t.type
                    }
                    : t
            )
        );
        }
        let old_val = appear;
        setAppear(Math.abs(old_val - 1));
    }

    return <>

        <div id="navbar">

            <h1>Finance Dashboard</h1>

            <div id="options">
                {role && <button id="transactions_manager" onClick={() => {
                    let new_val = Math.abs(appear - 1);
                    setAppear(new_val);

                }}>Handle Transactions</button> || null}
                <button id="role" onClick={() => {
                    let oldval = role;
                    setRole(Math.abs(role - 1))
                }}>{role && "Admin" || "Viewer"}</button>

                <button
                    id="mode"
                    onClick={() => {
                        setMode(Math.abs(mode - 1));
                    }}
                >
                </button>
            </div>
        </div>
        {appear && <div id="transactions_handler" >
            <div id="close_transactions_handler" onClick={(() => {
                let new_val = Math.abs(appear - 1);
                setAppear(new_val);
            })}>Back</div>
            <div id="transactions_options">
                <div className="op">
                    <h1>Add Transaction</h1>
                    <form className="t_forms" onSubmit={(e) => {
                        handleSubmit(e)
                    }}>
                        <input name="tno" placeholder="Enter Transaction No" defaultValue={transactions.length + 1}></input>
                        <input type="time" name="time" placeholder="Enter Time"></input>
                        <input name="amount" placeholder="Enter Amount"></input>
                        <input name="Category" placeholder="Enter Category"></input>
                        <input name="type" placeholder="Income(1)/ Expense(0)"></input>

                        <button type="submit">Submit</button>

                    </form>
                </div>
                <div className="op">
                    <h1>Edit Transaction</h1>
                    <form className="t_forms" onSubmit={(e) => {
                        handleUpdate(e)
                    }}>
                        <input name="tno" placeholder="Enter Transaction No"></input>
                        <input type="time" name="time" placeholder="Enter time"></input>
                        <input name="amount" placeholder="New Amount"></input>
                        <input name="Category" placeholder="New Category"></input>
                        <input name="type" placeholder="Income(1)/ Expense(0)"></input>
                        <button type="submit">Submit</button>
                    </form>

                </div>
            </div>
        </div> || null}


    </>



}

export default Nav;