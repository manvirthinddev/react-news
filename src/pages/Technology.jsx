import React from "react";
import useNewsData from "../hooks/useNewsData";
import NewsItem from "../components/NewsItem";

const Technology = () => {
  const { articles, loading } = useNewsData("technology");

  if (loading) return <h2>Loading Technology News...</h2>;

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

export default Technology;
