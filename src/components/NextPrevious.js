// import React, { Component } from 'react'
// import NewsItems from './NewsItems'
// import Spinner from './Spinner';
// import PropTypes from 'prop-types'


// export class News extends Component {

//   static defaultProps = {
//     country: 'us',
//     pageSize: 8,
//     category: 'general'
//   }

//   static propTypes = {
//     country: PropTypes.string,
//     pageSize: PropTypes.number,
//     category: PropTypes.string,
//   }

//   capitalizeFirstLetter = (str) => {
//     return str.charAt(0).toUpperCase() + str.slice(1);
//   }

//   constructor(props) {
//     super(props);
//     this.state = {
//       articles: [],
//       loading: false,
//       page: 1,

//     }
//     document.title = `${this.capitalizeFirstLetter(this.props.category)} - Get daily news!`;
//   }

//   async updateNews() {
//     const apiUrl = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=bd147e237ef741139fd4987942352cfe&page=${this.props.page}&pageSize=${this.props.pageSize}`;
//     this.setState({ loading: true });
//     let data = await fetch(apiUrl);
//     let parsedData = await data.json();
//     console.log(parsedData);

//     this.setState({
//       articles: parsedData.articles,
//       totalResults: parsedData.totalResults,
//       loading: false
//     })
//   }

//   async componentDidMount() {
//    this.updateNews();
//   }

//   handlePrevClick = async () => {
//     this.setState({
//        page: this.state.page - 1,
//     })
//     this.updateNews();
//   }
//   handleNextClick = async () => {
//     this.setState({
//        page: this.state.page + 1,
//     })
//     this.updateNews();
//   }

//   render() {
//     return (
//       <div className="first-section">
//         <div className="container my-5">
//           <div className="row my-4 mb-4">
//             <h1 className="heading text-center">Charles News - Top Headlines</h1>
//           </div>
//           <div className="row my-4 mb-4">
//             {this.state.loading && <Spinner />}
//           </div>
//           <div className="row">
//             {!this.state.loading && this.state.articles.map((element) => {
//               return <div className="col-md-3 my-3" key={element.url}>
//                 <NewsItems title={element.title ? element.title.slice(0, 40) : ""} description={element.description ? element.description.slice(0, 80) : ""} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
//               </div>
//             })}
//           </div>
//           <div className="container d-flex justify-content-evenly my-4 mb-4">
//             <button disabled={this.state.page <= 1} type="button" className="btn btn-dark" onClick={this.handlePrevClick}>&larr; Previous</button>
//             <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)} type="button" className="btn btn-dark" onClick={this.handleNextClick}>Next &rarr;</button>
//           </div>
//         </div>
//       </div>
//     )
//   }
// }

// export default News