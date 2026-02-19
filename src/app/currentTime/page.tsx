import React from 'react'

export const dynamic = 'force-dynamic'

const CurrentTime = () => {
  return (
    <div>Current Time : {new Date().toLocaleTimeString()}</div>
  )
}

export default CurrentTime