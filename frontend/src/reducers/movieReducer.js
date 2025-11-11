import { 
  GET_MOVIES_SUCCESS, 
  GET_MOVIES_ERROR,
  ADD_FEEDBACK_SUCCESS,
  GET_FEEDBACK_SUCCESS
} from "../actions/actionTypes";

const initialState = {
  movies: [],
  movie: {},
  feedback: [],
  error: null,
  loading: true,
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_MOVIES_SUCCESS:
      return {
        ...state,
        movies: action.payload,
        loading: false,
      };

    case GET_MOVIES_ERROR:
      return {
        ...state,
        error: action.error,
        loading: false,
      };



    case ADD_FEEDBACK_SUCCESS:
      return {
        ...state,
        feedback: [...state.feedback, action.payload],
      };

    case GET_FEEDBACK_SUCCESS:
      return {
        ...state,
        feedback: action.payload,
      };

    default:
      return state;
  }
}
