import {
  FETCH_POSTS_SUCCESS,
  ADD_POST_SUCCESS,
  UPDATE_POST_SUCCESS,
} from "./action";

const initialState = {
  posts: [],
};

const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_POSTS_SUCCESS:
      return {
        ...state,
        posts: action.payload,
      };
    case ADD_POST_SUCCESS:
      return {
        ...state,
        // Đưa bài viết mới lên đầu danh sách để dễ quan sát
        posts: [action.payload, ...state.posts],
      };
    case UPDATE_POST_SUCCESS:
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === Number(action.payload.id) ? action.payload : post
        ),
      };
    default:
      return state;
  }
};

export default rootReducer;