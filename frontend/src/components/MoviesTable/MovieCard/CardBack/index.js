import React from 'react'
import { connect } from 'react-redux';
import axios from 'axios';
import './style.css';

const CardBack = ({ ToggleFavouriteCard, id, liked, description, user }) => {
  const addToFavorites = async () => {
    if (!user?.id) {
      alert('Please login to add favorites');
      return;
    }
    try {
      await axios.post(`/api/users/${user.id}/favorites/${id}`);
      alert('Added to favorites!');
    } catch (error) {
      alert('Error: ' + (error.response?.data?.err || error.message));
    }
  };

  const addToWatchlist = async () => {
    if (!user?.id) {
      alert('Please login to add to watchlist');
      return;
    }
    try {
      await axios.post(`/api/users/${user.id}/watchlist/${id}`);
      alert('Added to watchlist!');
    } catch (error) {
      alert('Error: ' + (error.response?.data?.err || error.message));
    }
  };

  return ( 
    <div className="back">
       <h5> Summary </h5>
        <p> { description } </p>
        <div className="mt-3">
          <button className="btn btn-sm btn-danger me-2" onClick={addToFavorites}>
            <i className="fas fa-heart"></i> Favorite
          </button>
          <button className="btn btn-sm btn-primary" onClick={addToWatchlist}>
            <i className="fas fa-bookmark"></i> Watchlist
          </button>
        </div>
    </div>
    );
}

const mapStateToProps = (state) => ({
  user: state.auth.user
});
  
export default connect(mapStateToProps)(CardBack);
