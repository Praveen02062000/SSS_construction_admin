import AddToPhotosIcon from '@mui/icons-material/AddToPhotos';
import React from 'react';
import "./Comstyle/event.css";

function Events({ eventData, Addevent, title, action }) {
    return (
        <div className='event-con'>
            <div className='event-header'>
                <div className='event-title'>
                    <h2>{title}</h2>
                </div>
                <div className='event-add'>
                    <button className='btn btn-warning' onClick={() => { Addevent() }}><AddToPhotosIcon style={{ fontSize: "15px" }} />{action}</button>
                </div>
            </div>

            <div className='events-main'>
                <div className='row event-row'>
                    {eventData.map(value => {
                        return (
                            <div className='col event-col' key={value.id}>
                                <iframe src={value.link}></iframe>
                                <span>{value.title}</span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Events