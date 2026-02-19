import Modal from '@/components/Modal'
import React from 'react'

const InterceptedPage = async ({params} : {params : Promise<{id : string}>}) => {
    const {id} = await params
 const res = await fetch('https://jsonplaceholder.typicode.com/posts/'+id)
  const data = await res.json()
  console.log(data)
  return (
    <Modal>
  
   <div className="max-w-3xl mx-auto px-6 py-16 bg-white">
      <h1 className="text-4xl font-bold mb-6">
        {data.title} 
      </h1>

      <p className="text-gray-700 leading-relaxed mb-6">
        {data.body}
      </p>

      <div className="mt-8">
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
          Share Post
        </button>
      </div>
    </div>      </Modal>
  )
}

export default InterceptedPage