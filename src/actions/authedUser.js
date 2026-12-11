import { LOGOUT_USER, SET_AUTHED_USER } from './actionTypes';

export function setAuthedUser(id) {
  return { type: SET_AUTHED_USER, id };
}

export function logoutUser() {
  return { type: LOGOUT_USER };
}

// Checks the username and password against the users in the store.
// Returns true when the login worked, so the form can show an error otherwise.
export function handleLogin(id, password) {
  return (dispatch, getState) => {
    const { users } = getState();
    const username = id.trim();
    const user = Object.hasOwn(users, username) ? users[username] : null;
    if (!user || user.password !== password) return false;
    dispatch(setAuthedUser(user.id));
    return true;
  };
}
