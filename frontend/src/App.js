import React, { Component } from "react";
import {
  Route,
  Redirect,
  Switch,
  BrowserRouter as Router,
} from "react-router-dom";

import Movies from "./pages/Movies";
import AddMovieForm from "./pages/AddMovie";
import AddGenre from "./pages/AddGenre";
import Profile from "./pages/Profile";
import AdminPanel from "./pages/AdminPanel";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOTP from "./pages/VerifyOTP";
// import MovieForm from './components/movieForm';

import "./App.css";

import { Provider } from "react-redux";
import store from "./store";

class App extends Component {
  render() {
    return (
      <Provider store={store}>
        <Router>
          <div className="App">
            <Navbar />
            <Switch>
              <Route exact path="/movies/new" component={AddMovieForm} />
              <Route exact path="/genres/new" component={AddGenre} />
              <Route exact path="/profile" component={Profile} />
              <Route exact path="/admin" component={AdminPanel} />
              <Route exact path="/login" component={Login} />
              <Route path="/register" component={Register} />
              <Route path="/verify-otp" component={VerifyOTP} />
              <Route path="/movies" exact component={Movies} />

              <Redirect exact from="/" to="/movies" />
            </Switch>
            <Footer />
          </div>
        </Router>
      </Provider>
    );
  }
}

export default App;
