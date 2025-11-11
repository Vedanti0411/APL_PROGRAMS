import Axios from "axios";
import { 
  GET_MOVIES_SUCCESS, 
  GET_MOVIES_ERROR, 
  FAVOURITE_CARD_SUCCESS, 
  FAVOURITE_CARD_ERROR,
  ADD_FEEDBACK_SUCCESS,
  ADD_FEEDBACK_ERROR,
  GET_FEEDBACK_SUCCESS,
  GET_FEEDBACK_ERROR
} from "./actionTypes";

export const getMovies = () => {
  return async (dispatch) => {
    try {
      const result = await Axios.get("/api/movies");
      dispatch({ type: GET_MOVIES_SUCCESS, payload: result.data.movies });
    } catch (error) {
      dispatch({ type: GET_MOVIES_ERROR, error });
    }
  };
};

export const addMovie = (movie, history) => {
  return async (dispatch) => {
    console.log("Adding movie:", movie);
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user ? user.accessToken : null;
    const contentType = {
      headers: {
        "content-type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    };
    let formData = new FormData();
    formData.append("title", movie.title);
    formData.append("genre", movie.genre);
    formData.append("rate", movie.rate);
    formData.append("description", movie.description);
    formData.append("image", movie.image);
    formData.append("trailerLink", movie.trailerLink);
    formData.append("movieLength", movie.movieLength);

    try {
      console.log("Sending POST request to /api/movies/addMovie with data:", formData);
      const result = await Axios.post(
        "/api/movies/addMovie",
        formData,
        contentType
      );
      console.log("Received response from server:", result);
      dispatch({ type: GET_MOVIES_SUCCESS, payload: result.data.movies });
      history.push("/movies");
      const updatedMovies = await Axios.get("/api/movies");
      dispatch({
        type: GET_MOVIES_SUCCESS,
        payload: updatedMovies.data.movies,
      });
    } catch (error) {
      console.error("Error sending request:", error);
      dispatch({ type: GET_MOVIES_ERROR, error });
    }
  };
};
export const toggleFavorite = (movieId, userId) => {
  return async (dispatch) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user ? user.accessToken : null;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const result = await Axios.post(`/api/users/${userId}/favorites/${movieId}`, {}, config);
      dispatch({ type: FAVOURITE_CARD_SUCCESS, payload: result.data });
    } catch (error) {
      dispatch({ type: FAVOURITE_CARD_ERROR, error });
    }
  };
};



export const addFeedback = (movieId, feedback) => {
  return async (dispatch) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user ? user.accessToken : null;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      };
      
      const result = await Axios.post(`/api/movies/${movieId}/feedback`, { feedback }, config);
      dispatch({ type: ADD_FEEDBACK_SUCCESS, payload: result.data });
    } catch (error) {
      dispatch({ type: ADD_FEEDBACK_ERROR, error });
    }
  };
};

export const getFeedback = (movieId) => {
  return async (dispatch) => {
    try {
      const result = await Axios.get(`/api/movies/${movieId}/feedback`);
      dispatch({ type: GET_FEEDBACK_SUCCESS, payload: result.data.feedback });
    } catch (error) {
      dispatch({ type: GET_FEEDBACK_ERROR, error });
    }
  };
};