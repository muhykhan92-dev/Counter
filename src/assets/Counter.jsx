import React, { useState } from 'react'

function Counter() {
  const MAX = 33;
  const [count,setCount]= useState(0);
  const inc = ()=> { 
    setCount(count => (count < MAX ? count + 1 : count));
  }
  const res = ()=> { 
    setCount(0)
  }
  const dec = ()=> { 
    if(count>1)
      setCount(count-1)
  }
  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="container text-center" style={{ width: "50%" }}>
        <h2>Tasbeeh Counter</h2>
        <p><span className='text-warning fs-1'>{count}</span></p>
        <div className="d-flex gap-2 justify-content-center">
        <button disabled={count===MAX} onClick={inc} className='btn btn-success'>+</button>
        <button disabled={count===0} onClick={res} className='btn btn-primary'>🔄</button>
        <button disabled={count===0} onClick={dec} className='btn btn-danger'>-</button>
        </div>
        </div>
      </div>
    </>
  )
}

export default Counter