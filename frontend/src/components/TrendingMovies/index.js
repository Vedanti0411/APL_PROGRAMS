import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { getTrendingMovies } from '../../actions/moviesAction';
import MovieCard from '../MoviesTable/MovieCard';
import './style.css';

const TrendingMovies = ({ trendingMovies, getTrendingMovies, loading }) => {
  useEffect(() => {
    getTrendingMovies();
  }, []);

  if (loading) {
    return <div className="text-center">Loading trending movies...</div>;
  }

  return (
    <div className="trending-movies">
      <h2 className="trending-title">🔥 Trending Movies</h2>
      <div className="trending-grid">
        {trendingMovies.slice(0, 6).map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  trendingMovies: state.movie.trendingMovies,
  loading: state.movie.loading,
});

const mapDispatchToProps = {
  getTrendingMovies,
};

export default connect(mapStateToProps, mapDispatchToProps)(TrendingMovies);