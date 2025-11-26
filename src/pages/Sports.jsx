import React from "react";
import useNewsData from "../hooks/useNewsData";
import NewsItem from "../components/NewsItem";

const Sports = () => {
  const { articles, loading } = useNewsData("sports");

  if (loading) return <h2>Loading Sports News...</h2>;

  return (
    <div className="news-container">
      {articles.map((article, index) => (
        <NewsItem
          key={index}
          title={article.title}
          description={article.description}
          url={article.url}
          imageUrl={article.urlToImage}
        />
      ))}
    </div>
  );
};

export default Sports;
