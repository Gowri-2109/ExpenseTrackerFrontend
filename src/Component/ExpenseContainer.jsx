import React, { useEffect, useState } from 'react'
import Form from './Form'
import {v4 as uid} from 'uuid'
import History from './History.jsx'
import BalanceContainer from './BalanceContainer.jsx'
import { Link } from 'react-router-dom'


function ExpenseContainer(){

    const EXPENSE = [{
        id : uid(),
        title : "Food",
        amount : 50
    },{
        id : uid(),
        title : "Transport",
        amount : 20
    }]

    const [expense,setExpense] = useState(EXPENSE)

   async function addExpense(title,amount ){
    try{
        // setExpense([...expense,{id:uid(),title,amount}])
        //   console.log(expense);
        const NewExpense = await fetch('https://expensetracker-1-zesf.onrender.com/post',{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({title,amount})
        })

        const data = await NewExpense.json();
        console.log(data);

        if (data.NewExpense){
            setExpense([...expense,data.NewExpense])
        }
    } catch(error){
            console.log(error)
        }    
    }

    async function getExpenses(){
        const response = await fetch("https://expensetracker-1-zesf.onrender.com/all")
        const data = await response.json();
        setExpense(data);
    }

    useEffect(()=>{
        getExpenses();
    },[])
    async function deleteExpense(id){
        // setExpense(expense.filter((item)=>item.id!=id))
    await fetch(`https://expensetracker-1-zesf.onrender.com/all/${id}`,{
        method :"DELETE"
       })
       getExpenses();
    //    const details = await del.json();
    }
    return(
        <div className='expense-container'>
            {/* <button>OPEN</button> */}
            <BalanceContainer expense={expense}/>
            <Form addExpense={addExpense}/>
            <History expense={expense} deleteExpense={deleteExpense}/>
            
        </div>
        
    )
}
export default ExpenseContainer;