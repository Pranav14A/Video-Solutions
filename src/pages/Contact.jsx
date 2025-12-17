import React from 'react'

export default function Contact() {
  return (
    <div className="min-h-screen bg-dark text-white font-poppins pt-24 px-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-burn mb-4">Get in touch</h1>
      <p className="text-gray-300 max-w-xl text-center mb-6">
        Interested in working together? Drop a message.
      </p>

      <div className="w-full max-w-xl">
        <label className="block text-sm text-gray-300 mb-1">Email</label>
        <input className="w-full p-3 rounded-md bg-black border border-burn/10 mb-4" placeholder="your@email.com" />

        <label className="block text-sm text-gray-300 mb-1">Message</label>
        <textarea className="w-full p-3 rounded-md bg-black border border-burn/10 mb-4" rows="5" placeholder="Brief about the project..."></textarea>

        <button className="bg-burn text-dark px-6 py-3 rounded-md font-semibold">Send</button>
      </div>
    </div>
  )
}
