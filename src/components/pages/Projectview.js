import React, { useState, useEffect } from 'react';
import "../Comstyle/pro.css";
import { useParams } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import Navbar from '../Navbar';
import MainLogo from "../../assets/mainlogo.png";
import { ArrowBack } from '@mui/icons-material';
import { pro } from '../../data/message';
import ImageViewer from '../ImageViewer';
import { Breadcrumb, Card, Image } from 'react-bootstrap';


function Projectview() {
    const [load, setload] = useState(false);
    const { projectID } = useParams();
    const [currentImage, setCurrentImage] = useState([])

    const [ImageViewFlag, setImageViewFlag] = useState(false);

    function BackFunction() {
        window.history.back()
    }

    function ImageViewSetter(imageid, data) {
        setCurrentImage(data)
        setTimeout(() => {
            setImageViewFlag(true)
        }, 1000)
    }
    function BacktoPreview() {
        setImageViewFlag(false)
    }

    function ImageDisplayView(data) {
        return data.map(subdata => {
            return (
                <div className='main-img-con'>
                    <div className='img-head'>
                        <span>{subdata.date}</span>
                    </div>
                    <div>
                        {subdata.imgData.map((ele) => {
                            return <Card onClick={() => { ImageViewSetter(ele) }} key={ele.id}>
                                <Card.Img src={ele.data} />
                            </Card>
                        })}
                    </div>
                </div>
            )
        })
    }



    useEffect(() => {
        setTimeout(() => {
            setload(false)
        }, 500)
    }, [])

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
                            <div className='pro-view-main'>
                                <div className='pro-view-head'>
                                    <div onClick={() => { BackFunction() }} className='pro-back-btn' title='Back'>
                                        <ArrowBack />

                                    </div>
                                    <div className='pro-view-title'>
                                        <span>{pro[0].title}</span>
                                    </div>
                                </div>
                                <div className='pro-view-body'>
                                    <div className='pro-view-thumb'>
                                        <img src={pro[0].thumb} />
                                    </div>
                                    <div className='dates'>
                                        <span>Project Started : {pro[0].date.start}</span>
                                        <span>Project Ended : {pro[0].date.start}</span>
                                    </div>
                                    <div className='pro-view-big-title'>
                                        <h1>{pro[0].title}</h1>
                                    </div>
                                    <div className='pro-view-des'>
                                        <p>{pro[0].desc}</p>
                                    </div>
                                    <div className='pre-inner-gallery'>
                                        {/* {pro[0].image.map((ele) => {
                                            return <Card onClick={() => { ImageViewSetter() }} key={ele.id}>
                                                <Card.Img src={ele.data} />
                                            </Card>
                                        })} */}
                                        {ImageDisplayView(pro[0].image)}
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className='mb-nav'>
                            <Navbar page={"vp"} />
                        </div>
                    </div>
                    {ImageViewFlag && <ImageViewer imagedata={currentImage} back={BacktoPreview} />}
                </>
            }


        </div >
    )

}

export default Projectview