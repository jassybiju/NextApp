'use client'

import React from 'react'

const Erorr = ({error } : {error : Error}) => {
    console.log(error.message)
  return (
    <div>Erorr</div>
  )
}

export default Erorr