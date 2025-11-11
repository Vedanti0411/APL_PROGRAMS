import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import axios from "axios";
import { MoviesTable } from "../../components";

const Profile = ({ user }) => {
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });

  useEffect(() => {
    if (user?.id) {
      fetchProfile();
    }
  }, [user]);

const fetchProfile = async () => {
    try {
      const token = user.accessToken;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const response = await axios.get(`/api/users/${user.id}`, config);
      setProfile(response.data);
      setFormData({
        firstName: response.data.firstName || "",
        lastName: response.data.lastName || "",
        email: response.data.email || ""
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = user.accessToken;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.patch(`/api/users/${user.id}`, formData, config);
      alert("Profile updated successfully!");
      fetchProfile();
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile: " + (error.response?.data?.err || error.message));
    }
  };

  if (!user) {
    return (
      <div className="background-container">
        <div className="container py-5 text-center">
          <h2 className="text-white">Please log in to view your profile</h2>
        </div>
      </div>
    );
  }

  if (!profile) return <div className="text-center text-white">Loading...</div>;

  return (
    <div className="background-container">
      <div className="container py-5">
        <div className="row">
          <div className="col-md-3">
            <div className="card bg-dark text-white">
              <div className="card-body">
                <h5>Navigation</h5>
                <ul className="list-unstyled">
                  <li><button className={`btn btn-link text-white ${activeTab === 'profile' ? 'fw-bold' : ''}`} onClick={() => setActiveTab('profile')}>Profile</button></li>
                  <li><button className={`btn btn-link text-white ${activeTab === 'favorites' ? 'fw-bold' : ''}`} onClick={() => setActiveTab('favorites')}>Favorites</button></li>
                  <li><button className={`btn btn-link text-white ${activeTab === 'watchlist' ? 'fw-bold' : ''}`} onClick={() => setActiveTab('watchlist')}>Watchlist</button></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="col-md-9">
            {activeTab === 'profile' && (
              <div className="card bg-dark text-white">
                <div className="card-body">
                  <h3>Profile Information</h3>
                  <form onSubmit={handleUpdate}>
                    <div className="mb-3">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary">Update Profile</button>
                  </form>
                </div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div>
                <h3 className="text-white mb-4">My Favorites ({profile.favouriteMovies?.length || 0})</h3>
                {profile.favouriteMovies?.length > 0 ? (
                  <MoviesTable movies={profile.favouriteMovies} pageSize={12} currentPage={1} />
                ) : (
                  <p className="text-white">No favorite movies yet.</p>
                )}
              </div>
            )}

            {activeTab === 'watchlist' && (
              <div>
                <h3 className="text-white mb-4">My Watchlist ({profile.watchlist?.length || 0})</h3>
                {profile.watchlist?.length > 0 ? (
                  <MoviesTable movies={profile.watchlist} pageSize={12} currentPage={1} />
                ) : (
                  <p className="text-white">No movies in watchlist yet.</p>
                )}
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

export default connect(mapStateToProps)(Profile);