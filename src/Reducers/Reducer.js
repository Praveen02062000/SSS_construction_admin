import { createSlice } from "@reduxjs/toolkit";
import { addDoc, collection, getDocs, doc } from "firebase/firestore"
import { db } from "../Firebase/Firebase";
import { createAsyncThunk } from "@reduxjs/toolkit";





export const GetProject = createAsyncThunk("getprojects", async () => {
    const query = await getDocs(collection(db, "civilproject"));
    const data = []
    query.forEach(element => {
        data.push(element.data())
    });
    console.log(data);

    return data
})



export const AddProjectDB = createAsyncThunk("addProjectDb", async (data, olddata) => {
    try {
        // const collectionData = collection(db, 'civilproject');
        // await addDoc(collectionData, data).then((res) => {
        //     console.log("id : ", res.id)
        //     console.log(res)
        // })
        // return data;
        const res = await db.collection('civilproject').add({
            data
        })
        return res
    } catch (err) {
        return err.message
    }
})



export const SignOut = createAsyncThunk("SignOut", (res) => {
    return res;
})



export const LoginActionSetter = createAsyncThunk("LoginAuth", (userdata) => {

    return userdata
})


export const AuthChecker = createAsyncThunk("AuthChecker", async (response) => {
    return response;
})

const MainData = {
    projects: {
        load: true,
        err: false,
        data: []
    },
    AddProjectLoad: false,
    auth: {
        status: false,
        user: null,
        errlogin: false,
        errMsg: null,
        pageLoad: true
    }
}

export const Reducer = createSlice({
    name: "civilcon",

    initialState: MainData,

    reducers: {
        setAddProjectLoader: (state) => {
            return { ...state, AddProjectLoad: true }
        }
    },

    extraReducers: (builder) => {
        builder.addCase(SignOut.fulfilled, (state, action) => {
            if (action.payload.status === "signout") {
                state.auth = { status: false, user: null, errlogin: false, errMsg: null, pageLoad: false }
            }
        })

        builder.addCase(GetProject.pending, (state) => {
            state.projects = { ...state.projects, load: true }
        })

        builder.addCase(GetProject.rejected, (state) => {
            state.projects = { ...state.projects, load: false, err: true }
        })

        builder.addCase(GetProject.fulfilled, (state, action) => {
            console.log(action.payload)
            state.projects = { load: false, err: false, data: action.payload }
        })

        builder.addCase(AddProjectDB.fulfilled, (state, action) => {
            state.AddProjectLoad = false
            state.projects = { ...state.projects, data: [...state.projects.data, action.payload] }
            window.location.href = "/s3/projects"
        })

        builder.addCase(LoginActionSetter.fulfilled, (state, action) => {
            //console.log(action.payload)
            if (action.payload.err === null) {

                state.auth.status = true;
                state.auth.user = action.payload.data.user.email;
                state.auth.errlogin = false;
                state.auth.errMsg = null;
                state.auth.pageLoad = false;
                window.location.href = "/"
            } else {
                state.auth.status = false;
                state.auth.user = null;
                state.auth.errlogin = true;
                state.auth.errMsg = action.payload.err;
                state.auth.pageLoad = false;
            }
        })

        // builder.addCase(LoginActionSetter.rejected, (state, action) => {
        //     state.auth.status = false;
        //     state.auth.user = null;
        //     state.auth.errlogin = true;
        //     state.auth.errMsg = action.error.message;
        //     state.auth.pageLoad = false;
        // })

        builder.addCase(AuthChecker.fulfilled, (state, action) => {
            const res = action.payload;
            if (res.uid !== null && res.status === "login") {
                state.auth.status = true;
                state.auth.user = res.email;
                state.auth.errlogin = false;
                state.auth.errMsg = null;
                state.auth.pageLoad = false
            } else {
                state.auth.status = false;
                state.auth.user = null;
                state.auth.errlogin = false;
                state.auth.errMsg = null;
                state.auth.pageLoad = false
            }
        })
    }
})



export default Reducer.reducer;
export const { setAddProjectLoader } = Reducer.actions