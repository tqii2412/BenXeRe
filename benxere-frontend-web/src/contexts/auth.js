import { useReducer, createContext, useEffect } from "react";
import { authenticate } from "../services/authService";
import { getCurrentUser } from "../utils/axios";
import { buildUserFromToken } from "../utils/auth";

const initialState = {
  isLoggingIn: false,
  isLoggedIn: false,
  isAuthReady: false,
  user: null,
  error: null,
};

export const AuthStateContext = createContext();
export const AuthDispatchContext = createContext();

const ACTION_TYPES = {
  LOGIN_REQUEST: "LOGIN_REQUEST",
  LOGIN_SUCCESS: "LOGIN_SUCCESS",
  LOGIN_FAILURE: "LOGIN_FAILURE",
  LOGOUT_SUCCESS: "LOGOUT_SUCCESS",
  AUTH_READY: "AUTH_READY",
};

const reducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.LOGIN_REQUEST:
      return {
        ...state,
        isLoggedIn: false,
        user: null,
        isLoggingIn: true,
        error: null,
      };
    case ACTION_TYPES.LOGIN_SUCCESS:
      return {
        ...state,
        isLoggedIn: true,
        isAuthReady: true,
        user: action.payload.user,
        isLoggingIn: false,
        error: null,
      };
    case ACTION_TYPES.LOGIN_FAILURE:
      return {
        ...state,
        isLoggedIn: false,
        isAuthReady: true,
        user: null,
        isLoggingIn: false,
        error: action.payload.error,
      };
    case ACTION_TYPES.AUTH_READY:
      return {
        ...state,
        isAuthReady: true,
      };
    case ACTION_TYPES.LOGOUT_SUCCESS:
      return {
        ...state,
        ...initialState,
        isAuthReady: true,
      };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
};

export const login = async (dispatch, userData) => {
  dispatch({
    type: ACTION_TYPES.LOGIN_REQUEST,
  });
  try {
    const result = await authenticate(userData);
    if (result.authenticated) {
      const user = result.user || {
        email: userData.email,
        role: result.scope
      };
      
      dispatch({
        type: ACTION_TYPES.LOGIN_SUCCESS,
        payload: {
          user: user
        },
      });
      return true;
    } else {
      dispatch({
        type: ACTION_TYPES.LOGIN_FAILURE,
        payload: {
          error: "Invalid credentials",
        },
      });
    }
  } catch (error) {
    dispatch({
      type: ACTION_TYPES.LOGIN_FAILURE,
      payload: {
        error: error.message || "Sorry, unable to login!",
      },
    });
  }
};

export const logout = async (dispatch) => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  dispatch({
    type: ACTION_TYPES.LOGOUT_SUCCESS,
  });
};

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      if (!token) {
        dispatch({
          type: ACTION_TYPES.AUTH_READY,
        });
        return;
      }

      try {
        if (storedUser) {
          dispatch({
            type: ACTION_TYPES.LOGIN_SUCCESS,
            payload: {
              user: JSON.parse(storedUser)
            }
          });
          return;
        }

        const profile = await getCurrentUser();
        const user = {
          ...buildUserFromToken(token),
          ...profile,
          role: buildUserFromToken(token, profile).role,
        };

        localStorage.setItem('user', JSON.stringify(user));
        dispatch({
          type: ACTION_TYPES.LOGIN_SUCCESS,
          payload: {
            user,
          }
        });
      } catch (error) {
        console.error('Auth check error:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        dispatch({
          type: ACTION_TYPES.AUTH_READY,
        });
      }
    };

    checkAuth();
  }, []);
  return (
    <AuthDispatchContext.Provider value={dispatch}>
      <AuthStateContext.Provider value={state}>
        {children}
      </AuthStateContext.Provider>
    </AuthDispatchContext.Provider>
  );
};

export default AuthProvider;
