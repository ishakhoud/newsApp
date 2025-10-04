import React, { Component } from 'react'

export class NewsItem extends Component {
    
    
  render() {
    let {title,description ,imgUrl,newsUrl} = this.props;
    return (
      <div>
       <div className="card" style={{width:"18rem"}}>
  <img alt='...' src={!imgUrl?"https://variety.com/wp-content/uploads/2025/04/YouTube.jpg?w=1000&h=563&crop=1":imgUrl}/>
  <div className="card-body">
    <h5 className="card-title">{title}...</h5>
    <p className="card-text">{description}...</p>
    <a href={newsUrl} target="_blank" rel='noreferrer' className="btn btn-dark">Read more</a>
  </div>
</div>
      </div>
    )
  }
}

export default NewsItem
