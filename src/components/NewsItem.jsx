import React from 'react'

const NewsItem = ({ title, description, url, imageUrl }) => {
  return (
    <div className="news-card">
      <img src={imageUrl || "https://via.placeholder.com/300"} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={url} target="_blank" rel="noopener noreferrer">Read More</a>
    </div>
  )
}

export default NewsItem
