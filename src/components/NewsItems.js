import React, { Component } from 'react'


const NewsItems = (props) => {

  let { source, title, description, imageUrl, newsUrl, author, date } = props;

  return (
    <div className="newsItems">
      <div className="card">
        <a rel="noreferrer" href={newsUrl} target="_blank" className="image_link btn-dark"><img src={imageUrl} className="card-img-top" alt="..." /></a>
        <div className="card-body">
          <span className="position-absolute top-0 start-0 badge rounded-pill bg-success">
            {source}
          </span>
          <h5 className="card-title">{title}...</h5>
          <p className="card-text">{description}...</p>
          <p className="card-text"><small className="text-body-secondary">By: {!author ? "Unknown" : author} | At: {new Date(date).toLocaleString()}</small></p>
          <a rel="noreferrer" href={newsUrl} target="_blank" className="btn btn-dark">Read More</a>
        </div>
      </div>
    </div>
  )
}

export default NewsItems