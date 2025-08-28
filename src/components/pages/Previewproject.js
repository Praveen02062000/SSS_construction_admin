import React, { useEffect, useState } from 'react';
import "../../styles/proview.css";
import { Breadcrumb, Card, Image } from 'react-bootstrap';
import Mainlogo from "../../assets/mainlogo.png";
import ImageViewer from '../ImageViewer';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import StraightenIcon from '@mui/icons-material/Straighten';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { ArrowBack } from '@mui/icons-material';

function Previewproject({ Back, data }) {

    const [ImageViewFlag, setImageViewFlag] = useState(false);
    const [currentid, setcurrentid] = useState()



    function ImageViewSetter(imageid) {
        setTimeout(() => {
            setImageViewFlag(true)
        }, 500)
    }

    function BacktoPreview() {
        setImageViewFlag(false)
    }



    return (
        <div className='preview-con'>

            <div className='inner-preview'>

                <div className="pre-head">
                    <div className='back-btn-project-edit' >
                        <button className='btn btn-primary' onClick={() => { Back() }}> <ArrowBack />Back to Project</button>
                    </div>
                </div>

                <div className='pre-thumb'>
                    <div className='pre-thumb-img-show' style={{ backgroundImage: `url(${data.thumb.data})` }}></div>
                </div>

                <div className='pre-body'>
                    <div className='inner-pre-body'>
                        <div className='pre-title'>
                            <h1>{data.title}</h1>
                        </div>
                        <div className='pre-owner'>
                            <div className='pre-owner-com'>
                                <div className='pre-logo-con'>
                                    <img className='logo' src={Mainlogo} />
                                </div>
                                <div className='owner-name'>
                                    <span>S3 Construction and Developers</span>
                                    <span className='re-date'>{"Released date :" + data.currentdate}</span>
                                </div>
                            </div>

                        </div>

                        <div className='pre-des'>
                            <div className='pre-image-title'>
                                <h3>Project Details : </h3>
                            </div>

                            <div className='features-con'>
                                <div className='location-con'>
                                    <LocationCityIcon style={{ fontSize: "50px" }} />
                                    <span>{"Chennai"}</span>
                                </div>
                                <div className='location-con'>
                                    <StraightenIcon style={{ fontSize: "50px" }} />
                                    <span>{"200sqmt"}</span>
                                </div>
                                <div className='location-con'>
                                    <CalendarMonthIcon style={{ fontSize: "50px" }} />
                                    <span>{"34 days"}</span>
                                </div>
                            </div>
                            <div className='About-pro'>
                                <p>{data.des}</p>
                            </div>

                        </div>

                        <div className='pre-gallery'>
                            <div className='pre-image-title'>
                                <h3>Project Gallery</h3>
                            </div>
                            <div className='pre-image-date'>
                                <span>{data.currentdate}</span>
                            </div>
                            <div className='pre-inner-gallery'>
                                {data.ImageDatas.map((ele) => {
                                    return <Card onClick={() => { ImageViewSetter() }} key={ele.id}>
                                        <Card.Img src={ele.data} />
                                    </Card>
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {ImageViewFlag && <ImageViewer back={BacktoPreview} imagedata={data.ImageDatas} id={currentid} />}
        </div>
    )
}

export default Previewproject