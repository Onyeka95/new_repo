import React, { useState } from 'react';

function Herosection () {
    const [count, setcount] =useState(5)

    return (
        <div>
            <h2>count: {count}</h2>
            <button onClick={() => setcount(count + 1)} className='bg-blue-700'>
                Add 1
            </button>
        </div>
    )
   
        
        
}

export default Herosection;