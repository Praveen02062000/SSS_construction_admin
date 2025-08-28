import React, { useState } from 'react';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';


function AddEventCom({ back, comtitle }) {
    const [url, seturl] = useState("");
    const [title, settitle] = useState("");

    function UrlSetter(value) {
        const finalparams = value.split("/")[value.split("/").length - 1]
        const mainurl = "https://youtube.com/embed/" + finalparams;
        seturl(mainurl)
    }

    return (
        <div className='add-youtube-con'>
            <div className='add-you-header'>
                <div className='add-you-icon' onClick={() => { back() }} title='back'>
                    <KeyboardBackspaceIcon />
                </div>
                <div className='title-con'>
                    <span>{comtitle}</span>
                </div>
            </div>
            <div className='add-youtube-main'>
                <div className='iframe-con'>
                    {url && <iframe src={url}></iframe>}
                </div>
                <div className='url-setter'>
                    <FloatingLabel
                        controlId="floatingInput"
                        label="Youtube Url"
                        className="mb-3"
                    >
                        <Form.Control type="text" onChange={(e) => { UrlSetter(e.target.value) }} />
                    </FloatingLabel>
                </div>
                <div className='url-setter'>
                    <FloatingLabel
                        controlId="floatingInput"
                        label="Video Title"
                        className="mb-3"
                    >
                        <Form.Control type="text" onChange={(e) => { settitle(e.target.value) }} />
                    </FloatingLabel>
                </div>
                <div className='add-action-btn'>
                    <button className='btn btn-primary'>Upload details</button>
                    <button className='btn btn-danger'>Reset</button>
                </div>
            </div>
        </div>
    )
}

export default AddEventCom