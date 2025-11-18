import React, { Component } from "react";
import "./ContentRating.css";

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      totalRatings: 0,
      handleLike: () => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1,
          totalRatings: prevState.totalRatings + 1,
        }));
      },
      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1,
          totalRatings: prevState.totalRatings + 1,
        }));
      },
    };
  }
  render() {
    return (
      <>
        <div className="content-rating">
          <p>
            In a world overflowing with digital experiences, discovering and
            appreciating content that truly resonates can feel both exciting and
            overwhelming. Thoughtful content invites us to pause, reflect, and
            sometimes change our perspective; it can entertain, inform, and
            connect us to new ideas and communities. When we encounter something
            compelling, a simple like or dislike becomes a quick, meaningful
            signal: it helps creators understand what sparks curiosity, helps
            platforms surface more of what enriches our time, and helps other
            users find what’s worth their attention. Great content balances
            clarity of purpose with creativity, offers value without pretense,
            and treats its audience with respect—encouraging conversation rather
            than shutting it down. Whether it’s a short clip that brightens your
            day, a detailed article that answers a long-standing question, or a
            thoughtful post that challenges your assumptions, the most impactful
            pieces earn engagement because they are honest, well-crafted, and
            relevant. As you explore, try to be mindful: rate what you genuinely
            feel, share constructive feedback when possible, and remember that
            every small interaction contributes to a healthier, more interesting
            ecosystem of ideas.
          </p>
          <div className="rating-buttons">
            <button className="like-button" onClick={this.state.handleLike}>
              Like ({this.state.likes})
            </button>
            <button
              className="dislike-button"
              onClick={this.state.handleDislike}
            >
              Dislike ({this.state.dislikes})
            </button>
            <p>Total Ratings: {this.state.totalRatings}</p>
          </div>
        </div>
      </>
    );
  }
}

export default ContentRating;
