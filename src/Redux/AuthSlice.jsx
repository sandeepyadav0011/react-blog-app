import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    user: null
};

const AuthSlice = createSlice({
    name: "auth",
    initialState, // if speling is different of initalstate then you have pass here otherwise you can skip
    reducers: {
        SetUser(state, action) {
            state.user = action.payload
        },
        RemoveUser(state){
            state.user = null
        }
    }
})


export const {SetUser, RemoveUser} = AuthSlice.actions
export default AuthSlice.reducer