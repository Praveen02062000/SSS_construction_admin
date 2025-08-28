import React, { useState } from 'react';
import "../../styles/dash.css";
import MainLogo from "../../assets/mainlogo.png";
import { Spinner } from 'react-bootstrap';
import Navbar from '../Navbar';
import { useSelector } from 'react-redux';
import Events from '../Events';
import AddEventCom from '../AddEventCom';

function AddEvents() {
    const [load, setload] = useState(false);
    const { user } = useSelector(state => state.civilcon.auth);
    const [youtube, setyoutube] = useState(
        [
            { id: 1, link: "https://www.youtube.com/embed/RJdCC1nnywQ", title: "Craftsman Outlook" },
            { id: 2, link: "https://www.youtube.com/embed/RJdCC1nnywQ", title: "Craftsman Outlook" },
            { id: 3, link: "https://www.youtube.com/embed/RJdCC1nnywQ", title: "Craftsman Outlook" }
        ]
    )
    const [addy, setaddy] = useState(false);
    const [addn, setaddn] = useState(false);

    function AddYoutube() {
        setaddy(true)
    }

    function AddYoutubeBack() {
        setaddy(false)
    }

    function AddNew() {
        setaddn(true)
    }


    return (
        <div className='dash-con'>
            {load ? <Spinner animation="border" variant="primary" /> :
                <>
                    <div className='inner-dash'>
                        <div className='nav-body-con'>
                            <div className='logo-dash-con'>
                                <img src={MainLogo} alt='s3 con' />
                                <span>S3 Construction and Developers</span>
                            </div>
                            <div className='navbar-con'>
                                <Navbar page={"cr"} />
                            </div>
                        </div>
                        <div className='main-dash-con'>
                            {!addy && !addn && <>
                                <div className='mb-title'>
                                    <img src={MainLogo} alt='s3 con' />
                                    <span>S3 Construction and Developers</span>
                                </div>
                                <div className='dash-title'>
                                    <h1>Add Events</h1>
                                </div>
                                <Events Addevent={AddYoutube} title={"YouTube Events"} action={"Add Youtube"} eventData={youtube} />
                                {/* <Events Addevent={AddNew} title={"News Events"} action={"Add News"} eventData={[]} /> */}
                            </>}
                            {addy &&
                                <AddEventCom back={AddYoutubeBack} comtitle={"Add youtube"} />
                            }
                            {addn && <div>new tube</div>}
                        </div>
                        <div className='mb-nav'>
                            <Navbar page={"cr"} />
                        </div>
                    </div>
                </>
            }


        </div >
    )
}

export default AddEvents