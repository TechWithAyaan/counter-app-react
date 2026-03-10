import React, { useState } from 'react'

const App = () => {
    const [count, setCount] = useState(0)

  return (
    <div className='counter-div'>
<h1 id='count'>{count}</h1>
<div className="box">
<button className='increment-btn' onClick={() => setCount(count + 1)}>Increment</button>
<button className='decrement-btn' onClick={() => setCount(count - 1)}>Decrement</button>
<button className='reset-btn' onClick={() => setCount(0)}>Reset</button>
</div>
    </div>
  )
}

export default App