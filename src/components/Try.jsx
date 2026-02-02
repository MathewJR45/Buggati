import React from 'react'
import { useState } from 'react'
import { Button } from '@mui/material'
function Try() {
    const[isOn,issetOn]=useState(false);
     const handleClick=()=>  issetOn(!isOn)
   
  return (
    <div>
        <Button onClick={handleClick}>
            {isOn? "on":"off"}

        </Button>


    </div>
  )
}

export default Try