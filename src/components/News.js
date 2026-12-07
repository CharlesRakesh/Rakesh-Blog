import React, { Component, useEffect, useState } from 'react'
import NewsItems from './NewsItems'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';


const News = (props) => {

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capitalizeFirstLetter = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  const updateNews = async () => {
    props.setProgress(10);
    const apiUrl = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page + 1}&pageSize=${props.pageSize}`;
    setLoading(true);
    let data = await fetch(apiUrl);
    props.setProgress(30);
    let parsedData = await data.json();
    props.setProgress(70);

    setArticles(parsedData.articles);
    setTotalResults(parsedData.totalResults);
    setLoading(false);

    props.setProgress(100);
  }

  useEffect(() => {
    // Effect logic here
    document.title = `${capitalizeFirstLetter(props.category)} - Get daily news!`;
    updateNews();
  }, []);

  // const handlePrevClick = async () => {
  //   setPage(page - 1);
  //   updateNews();
  // }

  // const handleNextClick = async () => {
  //   setPage(page + 1);
  //   updateNews();
  // }

  const fetchMoreData = async () => {
    setPage(page + 1);
    const apiUrl = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${props.page +1}&pageSize=${props.pageSize}`;
    setLoading(true);
    let data = await fetch(apiUrl);
    let parsedData = await data.json();

    setArticles(articles.concat(parsedData.articles));
    setTotalResults(parsedData.totalResults);
    setLoading(false);
  }


  return (
    <div className="first-section">
      <div className="container" style={{marginTop: 8 + 'rem', marginBottom: 3 + 'rem'}}>
        <div className="row my-4 mb-4">
          <h1 className="heading text-center">Charles News - Top Headlines</h1>
        </div>
        <div className="row my-4 mb-4">
          {/* {loading && <Spinner />} */}
        </div>
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          style={{ overflow: 'hidden', }}
          hasMore={articles.length !== totalResults}
          loader={<Spinner />}
        >
          <div className="row">
            {/* {!loading && articles.map((element) => { */}
            {articles.map((element, index) => {
              return <div className="col-md-3 my-3" key={element.url + index}>
                <NewsItems title={element.title ? element.title.slice(0, 40) : ""} description={element.description ? element.description.slice(0, 80) : ""} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
              </div>
            })}
          </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-evenly my-4 mb-4">
            <button disabled={page <= 1} type="button" className="btn btn-dark" onClick={handlePrevClick}>&larr; Previous</button>
            <button disabled={.page + 1 > Math.ceil(totalResults / props.pageSize)} type="button" className="btn btn-dark" onClick={handleNextClick}>Next &rarr;</button>
          </div> */}
      </div>
    </div>
  )

}

News.defaultProps = {
  country: 'us',
  pageSize: 8,
  category: 'general'
}

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
}

export default News