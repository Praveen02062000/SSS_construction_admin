import React, { useEffect, useState } from 'react';
import "../../styles/project.css";
import MainLogo from "../../assets/mainlogo.png";
import { Spinner } from 'react-bootstrap';
import PreviewIcon from '@mui/icons-material/Preview';
import ImageIcon from '@mui/icons-material/Image';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import Navbar from '../Navbar';
import { pro } from "../../data/message";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';




function Project() {
    const [editflag, seteditflag] = useState(false);
    const { load, err, data } = useSelector((state) => state.civilcon.projects);

    const navigate = useNavigate();

    function NavigateProjectView(id) {
        try {
            navigate(`/s3/projects/${id}`)
        } catch (Err) {
            console.log(Err.message)
        }
    }


    function MiniProject(img, title, id) {
        return (
            <div className='project-single' key={id} >
                <div className='p-s-top'>
                    <div className='p-img-con'>
                        <img src={img} alt={title} />
                    </div>
                    <div className='p-title-con'>
                        <span>{title}</span>
                    </div>
                </div>
                <div className='p-s-bottom'>
                    <button onClick={() => { NavigateProjectView(id) }}>View</button>
                    <button>Edit</button>
                    <button>Delete</button>
                </div>
            </div>
        )
    }

    // useEffect(() => {
    //     setTimeout(() => {
    //         setload(false)
    //     }, 500)
    // }, [])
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
                                <Navbar page={"vp"} />
                            </div>
                        </div>
                        <div className='project-con'>
                            <div className='pro-home'>
                                <div className='p-main-head'>
                                    <h1>S3 Construction and Developers Projects</h1>
                                </div>
                                <div className='p-subhead'>
                                    <div className='p-input-con'>
                                        <input type='text' placeholder='Search' />
                                        <button className='btn btn-primary'>Search</button>
                                    </div>
                                    <div className='p-filter-con'>

                                    </div>
                                </div>
                                <div className='p-main-con'>

                                </div>
                            </div>

                        </div>
                        <div className='mb-nav'>
                            <Navbar page={"vp"} />
                        </div>
                    </div>
                </>
            }


        </div >
    )
}

export default Project