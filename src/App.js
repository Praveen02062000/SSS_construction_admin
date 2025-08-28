import React, { useEffect, useState } from 'react';
import Login from './components/pages/Login';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import Dashboard from './components/pages/Dashboard';
import Spinner from "react-bootstrap/Spinner";
import MainLogo from "./assets/mainlogo.png";
// import Navbar from './components/Navbar';
import AddProject from './components/pages/AddProject';
import Previewproject from './components/pages/Previewproject';
import AddAdmin from './components/pages/AddAdmin';
import ClientMessage from './components/pages/ClientMessage';
import Project from './components/pages/Project';
import Projectview from './components/pages/Projectview';
import { useDispatch, useSelector } from 'react-redux';
import { GetProject, AuthChecker } from './Reducers/Reducer';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { app } from "./Firebase/Firebase";
import AddEvents from './components/pages/AddEvents';


function App() {
    const dispatch = useDispatch();
    const { load, err, data } = useSelector(state => state.civilcon.projects)
    const { status, user, errlogin, errMsg, pageLoad } = useSelector(state => state.civilcon.auth)
    console.log(user, data)


    function AuthCheckerFun() {
        const auth = getAuth(app)
        onAuthStateChanged(auth, (user) => {
            if (user !== null) {
                const uid = user.uid;
                const response = { uid: uid, email: user.email, status: "login" }
                dispatch(AuthChecker(response))
                dispatch(GetProject());
            } else {

                const response = { uid: null, email: null, status: "not login" }
                dispatch(AuthChecker(response))
            }
        })
    }



    function FetchData() {
        AuthCheckerFun()
    }





    useEffect(() => {
        FetchData()
    }, [])

    const Router = createBrowserRouter([
        { path: "/", element: user ? <Dashboard /> : <Navigate to={"/s3/login"} /> },
        { path: "/s3/login", element: <Login /> },
        { path: "/s3/addProject", element: user ? <AddProject /> : <Navigate to={"/s3/login"} /> },
        { path: "/s3/createaccount", element: user ? <AddAdmin /> : <Navigate to={"/s3/login"} /> },
        { path: "/s3/projects", element: user ? <Project /> : <Navigate to={"/s3/login"} /> },
        { path: "/s3/Add-events", element: user ? <AddEvents /> : <Navigate to={"/s3/login"} /> },
        { path: "/s3/projects/:projectID", element: user ? <Projectview /> : <Navigate to={"/s3/login"} /> }
    ])

    return (
        <div className='main-app'>
            {pageLoad ? <div style={{ width: "100%", height: "100%", position: "absolute", backgroundColor: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div className='main-loading' style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                    <img src={MainLogo} style={{ width: "200px" }} />
                    <Spinner variant='primary' />
                </div>
            </div> : <>
                <RouterProvider router={Router}>
                </RouterProvider>
            </>}
        </div>

    )
}

export default App