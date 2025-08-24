import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchUsers = createAsyncThunk('users/fetch', async (_, { getState }) => {
  const { token } = getState().auth;
  const res = await axios.get('http://localhost:5000/api/users', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
});

const userSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  },
});

export default userSlice.reducer;
