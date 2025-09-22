import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import axios from "axios";

const AdminPanel = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [movies, setMovies] = useState([]);
  const [activeTab, setActiveTab] = useState("users");

  useEffect(() => {
    if (user?.role === "admin") {
      fetchUsers();
      fetchMovies();
    }
  }, [user]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("/api/users/all");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const fetchMovies = async () => {
    try {
      const response = await axios.get("/api/movies");
      setMovies(response.data);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  const deleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`/api/users/${userId}`);
        fetchUsers();
        alert("User deleted successfully!");
      } catch (error) {
        console.error("Error deleting user:", error);
      }
    }
  };

  const deleteMovie = async (movieId) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      try {
        await axios.delete(`/api/movies/${movieId}`);
        fetchMovies();
        alert("Movie deleted successfully!");
      } catch (error) {
        console.error("Error deleting movie:", error);
      }
    }
  };

  if (user?.role !== "admin") {
    return (
      <div className="background-container">
        <div className="container py-5 text-center">
          <h2 className="text-white">Access Denied</h2>
          <p className="text-white">You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="background-container">
      <div className="container py-5">
        <h2 className="text-white mb-4">Admin Panel</h2>
        
        <div className="row mb-4">
          <div className="col-md-12">
            <div className="card bg-dark text-white">
              <div className="card-body">
                <div className="row text-center">
                  <div className="col-md-4">
                    <h4>{users.length}</h4>
                    <p>Total Users</p>
                  </div>
                  <div className="col-md-4">
                    <h4>{movies.length}</h4>
                    <p>Total Movies</p>
                  </div>
                  <div className="col-md-4">
                    <h4>{users.filter(u => u.role === 'admin').length}</h4>
                    <p>Admin Users</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-2">
            <div className="card bg-dark text-white">
              <div className="card-body">
                <ul className="list-unstyled">
                  <li><button className={`btn btn-link text-white ${activeTab === 'users' ? 'fw-bold' : ''}`} onClick={() => setActiveTab('users')}>Manage Users</button></li>
                  <li><button className={`btn btn-link text-white ${activeTab === 'movies' ? 'fw-bold' : ''}`} onClick={() => setActiveTab('movies')}>Manage Movies</button></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="col-md-10">
            {activeTab === 'users' && (
              <div className="card bg-dark text-white">
                <div className="card-body">
                  <h4>User Management</h4>
                  <div className="table-responsive">
                    <table className="table table-dark">
                      <thead>
                        <tr>
                          <th>Email</th>
                          <th>Name</th>
                          <th>Role</th>
                          <th>Favorites</th>
                          <th>Watchlist</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map(user => (
                          <tr key={user._id}>
                            <td>{user.email}</td>
                            <td>{user.firstName} {user.lastName}</td>
                            <td><span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>{user.role}</span></td>
                            <td>{user.favouriteMovies?.length || 0}</td>
                            <td>{user.watchlist?.length || 0}</td>
                            <td>
                              <button className="btn btn-sm btn-danger" onClick={() => deleteUser(user._id)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'movies' && (
              <div className="card bg-dark text-white">
                <div className="card-body">
                  <h4>Movie Management</h4>
                  <div className="table-responsive">
                    <table className="table table-dark">
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Rating</th>
                          <th>Genre</th>
                          <th>Duration</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {movies.map(movie => (
                          <tr key={movie._id}>
                            <td>{movie.title}</td>
                            <td>{movie.rate}</td>
                            <td>{movie.genre?.map(g => g.name).join(", ")}</td>
                            <td>{movie.movieLength}</td>
                            <td>
                              <button className="btn btn-sm btn-danger" onClick={() => deleteMovie(movie._id)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  user: state.auth.user
});

export default connect(mapStateToProps)(AdminPanel);