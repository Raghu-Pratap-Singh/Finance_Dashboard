'use client'
import React, { useEffect, useState, useRef, useContext } from "react";
import gsap from "gsap";
import { Context } from '@/app/ContextAPI/Tools';
import {
    LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
    BarChart, Bar
} from "recharts";
function Container() {
    let { transactions, setTransactions } = useContext(Context);
    let [sortmode, setSortmode] = useState(0);
    // 1 -> by time 
    // 2 -> by Amount
    useEffect(() => {
        if (!transactions || transactions.length === 0) return;

        let sorted = [...transactions];

        if (sortmode === 1) {
            // sort by time (HH:MM:SS string comparison works correctly)
            sorted.sort((a, b) => a.time.localeCompare(b.time));
        } else if (sortmode === 2) {
            // sort by amount descending (highest first)
            sorted.sort((a, b) => Number(b.amount) - Number(a.amount));
        }

        setTransactions(sorted);
        setIssort(0); // close dropdown

    }, [sortmode]);
    let [issort, setIssort] = useState(0);
    // THESE STATES ONLY CAN BE AFFECTED USING NAVBAR, SO PUTTING THEM IN CONTEXT_API IS WASTE AND WILL BE COMPLEX
    const [highestCategory, setHighestCategory] = useState("N/A");
    const [highestAmount, setHighestAmount] = useState(0);
    const [avgExpense, setAvgExpense] = useState(0);
    const [totalIncome, setTotalIncome] = useState(0);
    const [totalExpense, setTotalExpense] = useState(0);
    const [balance, setBalance] = useState(0);
    const [balanceData, setBalanceData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);

    useEffect(() => {
        if (!transactions || transactions.length === 0) {
            setHighestCategory("N/A");
            setHighestAmount(0);
            setAvgExpense(0);

            setTotalIncome(0);
            setTotalExpense(0);
            setBalance(0);

            setBalanceData([]);
            setCategoryData([]);

            return;
        }

        const expenses = transactions.filter(t => t.type === 0);

        // CATEGORY TOTALS
        const categoryTotals = {};
        expenses.forEach(t => {
            categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
        });

        // HIGHEST CATEGORY
        let topCategory = "N/A";
        let topAmount = 0;

        for (let cat in categoryTotals) {
            if (categoryTotals[cat] > topAmount) {
                topAmount = categoryTotals[cat];
                topCategory = cat;
            }
        }

        // AVERAGE
        const total = expenses.reduce((sum, t) => sum + Number(t.amount), 0);
        const avg = expenses.length ? (total / expenses.length).toFixed(2) : 0;

        // SET STATE
        setHighestCategory(topCategory);
        setHighestAmount(topAmount);
        setAvgExpense(avg);

        // INCOME
        const income = transactions
            .filter(t => t.type === 1)
            .reduce((sum, t) => sum + Number(t.amount), 0);

        // EXPENSE
        const expense = transactions
            .filter(t => t.type === 0)
            .reduce((sum, t) => sum + Number(t.amount), 0);

        //SET VALUES
        setTotalIncome(income);
        setTotalExpense(expense);
        setBalance(income - expense);
        //  BALANCE TREND
        let runningBalance = 0;
        const tempBalanceData = [];

        transactions.forEach((t) => {
            if (t.type === 1) runningBalance += Number(t.amount);
            else runningBalance -= Number(t.amount);

            tempBalanceData.push({
                time: t.time,
                balance: runningBalance
            });
        });

        // CATEGORY DATA
        const categoryMap = {};

        transactions.forEach((t) => {
            if (t.type === 0) {
                categoryMap[t.category] =
                    (categoryMap[t.category] || 0) + Number(t.amount);
            }
        });

        const tempCategoryData = Object.keys(categoryMap).map((key) => ({
            category: key,
            amount: categoryMap[key]
        }));

        //  SET STATE
        setBalanceData(tempBalanceData);
        setCategoryData(tempCategoryData);
    }, [transactions]);


    return <>
        <div id="container">
            <div id="transaction_view">
                {issort && <div id="sort_options">
                    <h3 onClick={() => {
                        setSortmode(1)
                    }}>By time</h3>
                    <h3 onClick={() => {
                        setSortmode(2)
                    }}>By Amount</h3>

                </div> || null}
                <h1>Transaction History <span id="sorter" onClick={() => {
                    let old = issort;
                    setIssort(Math.abs(old - 1));
                }}>sort</span></h1>
                <div id="transaction_items">
                    {transactions.map((val, index) => (
                        <div key={index} className="transaction_item_card">
                            <h3>{val.tno}</h3>
                            <div className="items">
                                <h3>{val.time}</h3>
                                <h3 className={`type_${val.type}`}>{val.type && "+" || "-"}{val.amount}</h3>
                                <h3 >{val.category}</h3>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
            <div id="common_view">

                {/*  Balance Trend */}
                <div className="chart_card">
                    <h2>Balance Trend</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={balanceData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="balance" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Category Breakdown */}
                <div className="chart_card">
                    <h2>Spending Breakdown</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={categoryData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="category" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="amount" fill="#ffe102" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

            </div>
        </div>
        <div id="container_2">

            <div className="secondary_items">
                <h1>Insight</h1>
                <div className="s_item">
                    <div className="insight_item_card">
                        <h2>Top Category</h2>
                        <p className="big">{highestCategory}</p>
                        <p className="sub">₹ {highestAmount}</p>
                    </div>

                    <div className="insight_item_card">
                        <h2>Avg Expense</h2>
                        <p className="big">₹ {avgExpense}</p>
                        <p className="sub">per transaction</p>
                    </div>
                </div>
            </div>
            <div className="secondary_items">

                <h1>Summary</h1>
                <div className="s_item">

                    <div className="insight_item_card">
                        <h2>Balance</h2>
                        <p className="big">₹ {balance}</p>
                        <p className="sub">current</p>
                    </div>

                    <div className="insight_item_card">
                        <h2>Income</h2>
                        <p className="big type_1">₹ {totalIncome}</p>
                        <p className="sub">total earned</p>
                    </div>

                    <div className="insight_item_card">
                        <h2>Expense</h2>
                        <p className="big type_0">₹ {totalExpense}</p>
                        <p className="sub">total spent</p>
                    </div>

                </div>
            </div>


        </div>
    </>
}
export default Container;