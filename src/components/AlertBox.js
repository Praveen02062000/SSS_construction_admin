import React, { useState } from 'react';
import "./Comstyle/alert.css";
import { Close, CloseOutlined } from '@mui/icons-material';

function AlertBox({ ReturnFlag, alertText, title, closeFun }) {
    return (
        <div className='alert-box'>
            <div className='alert-con'>
                <div className='cancel-btn-con'>
                    <div className='alert-title'>
                        <span>{title}</span>
                    </div>
                    <div onClick={() => { closeFun() }}>
                        <CloseOutlined />
                    </div>
                </div>
                <div className='alert-text'>
                    <span>{alertText}</span>
                </div>
                <div className='alert-act-btn'>
                    <button className='btn btn-primary' onClick={() => { ReturnFlag() }}>Reset</button>
                    <button className='btn btn-danger' onClick={() => { closeFun() }}>Cancel</button>
                </div>
            </div>
        </div>
    )
}

export default AlertBox