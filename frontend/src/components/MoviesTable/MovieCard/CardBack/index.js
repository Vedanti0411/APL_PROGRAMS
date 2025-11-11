import React, { useState } from 'react'
import { connect } from 'react-redux';
import axios from 'axios';
import { addFeedback } from '../../../../actions/moviesAction';
import './style.css';

const CardBack = ({ ToggleFavouriteCard, id, liked, description, user, addFeedback }) => {
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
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

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!user?.id) {
      alert('Please login to add feedback');
      return;
    }
    if (feedback.trim()) {
      addFeedback(id, feedback);
      setFeedback('');
      setShowFeedback(false);
      alert('Feedback added!');
    }
  };

  return ( 
    <div className="back">
       <h5> Summary </h5>
        <p> { description } </p>
        {user && (
          <div className="mt-3">
            <button className="btn btn-sm btn-danger me-2" onClick={addToFavorites}>
              <i className="fas fa-heart"></i> Favorite
            </button>
            <button className="btn btn-sm btn-primary me-2" onClick={addToWatchlist}>
              <i className="fas fa-bookmark"></i> Watchlist
            </button>
            <button 
              className="btn btn-sm btn-success" 
              onClick={() => setShowFeedback(!showFeedback)}
            >
              <i className="fas fa-comment"></i> Feedback
            </button>
            {showFeedback && (
              <form onSubmit={handleFeedbackSubmit} className="mt-2">
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="form-control mb-2"
                  rows="3"
                />
                <button type="submit" className="btn btn-sm btn-primary">
                  Submit
                </button>
              </form>
            )}
          </div>
        )}
    </div>
    );
}

const mapStateToProps = (state) => ({
  user: state.auth.user
});

const mapDispatchToProps = {
  addFeedback,
};
  
export default connect(mapStateToProps, mapDispatchToProps)(CardBack);
