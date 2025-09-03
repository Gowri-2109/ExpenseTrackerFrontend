import React, { useState } from 'react'

function Form(props) {
    const [title,setTitle] = useState("")
    const [amount,setAmount] = useState("")

  function handleTitleChange(e){
    setTitle(e.target.value)
  }
  function handleAmountChange(e){
    setAmount(e.target.value)
  }

  function handleSubmit(e){
    e.preventDefault();
    props.addExpense(title,amount)
    setTitle("")
    setAmount("")
    
  }

  return (
  <>
    <div className='expense-form'>
      <h1>Add Income / Expense</h1>
        <form onSubmit={handleSubmit}>
          <div className='form-group'>
            <label className='form-label'>Title</label>
              <input className='form-input' type='text' value={title}
                onChange={handleTitleChange}/>

            <label className='form-label'>Amount</label>
              <input className='form-amount' type = 'number' value={amount}
                onChange={handleAmountChange}/><br/>

            <button type='submit'>Add Expense</button>
          </div>
        </form>
    </div>
  </>
  )
}

export default Form