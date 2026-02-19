import React from 'react'

const BlogLayout = ({children , modals} : {modals : React.ReactNode, children : React.ReactNode}) => {
  return (
    <>
    hi
    {modals}
    {children}
    </>
  )
}

export default BlogLayout