import React, { useEffect, useState } from "react";
import "../styles/nav.css";
import { Button } from "react-bootstrap";
import DashboardIcon from '@mui/icons-material/Dashboard';
import AddToPhotosIcon from '@mui/icons-material/AddToPhotos';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SourceIcon from '@mui/icons-material/Source';
import MessageIcon from '@mui/icons-material/Message';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import { app } from "../Firebase/Firebase";
import { useDispatch } from "react-redux";
import { SignOut } from "../Reducers/Reducer";

function Navbar({ page }) {
    const [pages, setpages] = useState({ dash: false, ap: false, an: false, vp: false, cr: false, set: false })
    const navigate = useNavigate()
    const mb_style = { fontSize: "5px", backgroundColor: "white", width: "4rem", height: "4rem", transition: "1s", position: "relative", borderRadius: "20%", color: "black" }
    const auth = getAuth(app);
    const dispatch = useDispatch();

    function Setterpage() {
        switch (page) {
            case "dash":
                setpages({ dash: true, ap: false, an: false, vp: false, cr: false, set: false });
                break;
            case "ap":
                setpages({ dash: false, ap: true, an: false, vp: false, cr: false, set: false });
                break;
            case "an":
                setpages({ dash: false, ap: false, an: true, vp: false, cr: false, set: false });
                break;
            case "vp":
                setpages({ dash: false, ap: false, an: false, vp: true, cr: false, set: false });
                break;
            case "cr":
                setpages({ dash: false, ap: false, an: false, vp: false, cr: true, set: false });
                break;
            case "set":
                setpages({ dash: false, ap: false, an: false, vp: false, cr: false, set: true });
                break;
        }
    }

    function SignOutHandlers() {
        signOut(auth).then(() => {
            dispatch(SignOut({ status: "signout" }));
            navigate('/s3/login')
        }).catch((err) => {
            dispatch(SignOut({ status: err.message }));
        })
    }

    function NavigatePage(url) {
        navigate(url)
    }
    useEffect(() => {
        Setterpage()
    }
        , [])
    return (
        <div className="main-navbar">
            <div className="desk-nav">
                <div className="nav">
                    <div onClick={() => { navigate('/') }} className="dash-page" style={pages.dash ? { backgroundColor: "blue", color: "white" } : {}}>
                        <DashboardIcon />
                        <span>Dashboard</span>
                    </div>
                    <div onClick={() => { NavigatePage("/s3/addProject") }} className="add-project-page" style={pages.ap ? { backgroundColor: "blue", color: "white" } : {}}>
                        <AddToPhotosIcon />
                        <span>Add New Project</span>
                    </div>
                    <div className="Add-person-page" onClick={() => { NavigatePage("/s3/createaccount") }} style={pages.an ? { backgroundColor: "blue", color: "white" } : {}}>
                        <PersonAddIcon />
                        <span>Add New Admin</span>
                    </div>
                    <div className="view-project-page" onClick={() => { NavigatePage("/s3/projects") }} style={pages.vp ? { backgroundColor: "blue", color: "white" } : {}}>
                        <SourceIcon />
                        <span>View All Projects</span>
                    </div>
                    <div className="Message-page" onClick={() => { NavigatePage("/s3/Add-events") }} style={pages.cr ? { backgroundColor: "blue", color: "white" } : {}}>
                        <AddToPhotosIcon />
                        <span>Add Events</span>
                    </div>
                    <div className="setting-page" style={pages.set ? { backgroundColor: "blue", color: "white" } : {}}>
                        <SettingsIcon />
                        <span>Setting</span>
                    </div>
                </div>
                <div className="logout-con">
                    <div className="log-out">
                        <Button onClick={() => { SignOutHandlers() }} variant="danger"><LogoutIcon />Logout</Button>
                    </div>
                </div>
            </div>
            <div className="mb-nav">
                <div className="mb-nav-mini">

                    <div onClick={() => { NavigatePage("/s3/addProject") }} className="add-project-page" style={pages.ap ? mb_style : {}}>
                        <AddToPhotosIcon />
                        <span>Add Project</span>
                    </div>
                    <div className="Add-person-page" onClick={() => { NavigatePage("/s3/createaccount") }} style={pages.an ? mb_style : {}}>
                        <PersonAddIcon />
                        <span>Add Admin</span>
                    </div>
                    <div onClick={() => { navigate('/') }} className="dash-page" style={pages.dash ? mb_style : {}}>
                        <DashboardIcon />
                        <span>Dashboard</span>
                    </div>
                    <div className="view-project-page" onClick={() => { NavigatePage("/s3/projects") }} style={pages.vp ? mb_style : {}}>
                        <SourceIcon />
                        <span>View Projects</span>
                    </div>
                    <div className="Message-page" onClick={() => { NavigatePage("/s3/Add-events") }} style={pages.cr ? mb_style : {}}>
                        <AddToPhotosIcon />
                        <span>Add Events</span>
                    </div>
                    <div className="setting-page" style={pages.set ? mb_style : {}}>
                        <SettingsIcon />
                        <span>Setting</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar;