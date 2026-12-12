import { createSlice } from '@reduxjs/toolkit';
import { loadJSON, uid } from '../../utils/storage';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: loadJSON('user', null),
    users: loadJSON('registeredUsers', []),
  },
  reducers: {
    userRegistered(state, { payload }) { state.users.push(payload); },
    setUser(state, { payload }) { state.user = payload; },
    profileUpdated(state, { payload }) {
      if (!state.user) return;
      state.users = state.users.map((u) => (u.id === state.user.id ? { ...u, ...payload } : u));
      state.user = { ...state.user, ...payload };
    },
  },
});

export const { userRegistered, setUser, profileUpdated } = authSlice.actions;

// Thunks: plain functions that receive (dispatch, getState). They return
// a result object so the pages can show success / error messages.
export const signupUser = ({ name, email, phone, password }) => (dispatch, getState) => {
  const { users } = getState().auth;
  if (users.some((u) => u.email === email)) {
    return { success: false, message: 'An account with this email already exists.' };
  }
  const newUser = {
    id: uid('USR'), name, email, phone,
    password, // demo only — never store plain passwords in a real app
    addresses: [],
    preferences: { newsletter: true, smsAlerts: false },
    createdAt: new Date().toISOString(),
    blocked: false,
  };
  dispatch(userRegistered(newUser));
  const { password: _pw, ...safeUser } = newUser;
  dispatch(setUser(safeUser));
  return { success: true };
};

export const loginUser = ({ email, password }) => (dispatch, getState) => {
  const found = getState().auth.users.find((u) => u.email === email && u.password === password);
  if (!found) return { success: false, message: 'Invalid email or password.' };
  if (found.blocked) return { success: false, message: 'This account has been blocked.' };
  const { password: _pw, ...safeUser } = found;
  dispatch(setUser(safeUser));
  return { success: true };
};

export default authSlice.reducer;
