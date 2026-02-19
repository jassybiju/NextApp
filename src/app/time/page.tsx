import React from 'react'

export const dynamic ='force-static'
export const revalidate = 10

const TimePage = () => {
  return (
    <div>Current Time : {new Date().toLocaleTimeString()}</div>
  )
}

export default TimePage