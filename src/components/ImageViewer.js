import React, { useState } from 'react';
import "../styles/proview.css";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Card, Image } from 'react-bootstrap';


function ImageViewer({ imagedata, back }) {
    const [index, setindex] = useState(0);

    function setIndexImage(id) {
        setindex(id)
    }

    function miniImage() {
        return imagedata.map((val) => {
            return (
                <div className='card-image-mini' key={val.id} onClick={() => { setIndexImage(imagedata.indexOf(val)) }}>
                    <img src={val.data} />
                </div>
            )
        })
    }
    return (
        <div className='image-view-con'>
            <div className='image-view-header'>
                <div className='back-btn' onClick={() => { back() }}>
                    <ArrowBackIcon style={{ color: "white" }} />

                </div>
                <div className='image-title'>
                    <span>{imagedata[index].value}</span>
                </div>
            </div>
            <div className='image-view-body'>
                <Image src={imagedata[index].data} className='main-image' />
            </div>
            <div className='image-view-footer'>
                <div className='mini-div'>
                    {miniImage()}
                </div>
            </div>

        </div>
    )
}

export default ImageViewer