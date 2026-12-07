import React, { Component } from 'react'
import loading from './loading.gif'


const Spinner = () => {
  return (
    <div className="loading-spinner text-center my-4">
      <img src={loading} alt={loading} />
    </div>
  )
}

export default Spinner