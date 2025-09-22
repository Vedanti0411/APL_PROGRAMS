import {
  LOGIN_SUCCESS,
  LOGIN_ERROR,
  SIGNOUT,
  SIGNUP_ERROR,
  SIGNUP_SUCCESS,
} from "../actions/actionTypes";

const userData = JSON.parse(localStorage.getItem("user"));

const initState = {
  loggedIn: userData ? true : false,
  user: userData ? userData.user : null,
  authMessage: null,
};

export default function (state = initState, action) {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        ...state,
        loggedIn: true,
        user: action.payload.user,
        authMessage: action.payload.message,
      };
    case LOGIN_ERROR:
      return {
        ...state,
        authMessage: action.error.response.data.error,
      };
    case SIGNUP_SUCCESS:
      return {
        ...state,
        loggedIn: false,
        user: null,
        authMessage: action.payload.message,
      };

    case SIGNUP_ERROR:
      return {
        ...state,
        authMessage: action.error.response.data.error,
      };

    case SIGNOUT:
      return {
        ...state,
        user: null,
        loggedIn: false,
        authMessage: null,
      };
    default:
      return state;
  }
}
