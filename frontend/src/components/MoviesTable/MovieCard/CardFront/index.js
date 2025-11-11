import React from "react";
import { connect } from "react-redux";

import "./style.css";

const CardFront = ({
  coverImage,
  rate,
  title,
  genre,
  trailerLink,
  movieLength,
  user,
  movie,

}) => {


  return (
    <div className="front">
      <img src={coverImage} alt="coverImage" />
      <div className="card-footer">
        <h4> {title} </h4>
        <p>
          {movieLength} / {genre.map((g) => g.name).join(", ")}
        </p>

        {user && (
          <div>
            <a
              href={trailerLink}
              target="_blank"
              rel="noopener noreferrer"
              className="trailer-btn"
              onClick={(e) => e.stopPropagation()}
            >
              Watch Trailer
            </a>

          </div>
        )}
      </div>
      <span className="like"> {rate}</span>
    </div>
  );
};

const mapStateToProps = (state) => ({
  user: state.auth.user
});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(CardFront);
