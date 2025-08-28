import React, { useRef, useState } from 'react';
import { Visibility } from '@mui/icons-material';
import { VisibilityOff } from '@mui/icons-material';
import "./Comstyle/Input.css";


function InputCom({ OutText, Label, Type, HelpText, Error, Style, Color }) {
    const InputRef = useRef();
    const [text, settext] = useState("");
    const [Focus, setFocus] = useState("label-blur");
    const [passShow, setpassShow] = useState(false);
    const passEyeStyle = { color: "white", fontSize: "18px" }

    function SpanStyle() {
        if (Error === null || Error === undefined) {
            return { color: Color }
        } else {
            return Error ? { color: "red" } : { color: Color }
        }
    }

    function FocusInput() {
        setFocus("label-focus")
        InputRef.current.focus()
    }

    function BlurInput() {
        if (text) {
            setFocus("label-focus")
        } else {
            setFocus("label-blur")
        }
    }

    function PassViewFun() {
        setpassShow(!passShow)
    }


    if (Type === "text") {
        return (<div className='Input-con'>
            <div className='inner-input' onClick={() => { FocusInput() }}>
                <span style={SpanStyle()} className={Focus}>{Label}</span>
                <input
                    ref={InputRef}
                    onChange={(e) => {
                        OutText(e)
                        settext(e.target.value)
                    }}

                    onBlur={() => {
                        BlurInput()
                    }}
                    style={{ color: Color }} type={Type} />
            </div>
            {Error && <span style={{ color: "red", fontSize: "12px" }} className='err-help-text'>{HelpText}</span>}
        </div>)
    }
    else if (Type === "password") {
        return (<div className='Input-con'>
            <div className='inner-input' onClick={() => { FocusInput() }}>
                <span style={SpanStyle()} className={Focus}>{Label}</span>
                <input
                    ref={InputRef}
                    onChange={(e) => {
                        OutText(e)
                        settext(e.target.value)
                    }}

                    onBlur={() => {
                        BlurInput()
                    }}
                    style={{ color: Color }} type={passShow ? "text" : Type} />
                <div className='pass-show' onClick={() => { PassViewFun() }}>
                    {passShow ? <Visibility style={passEyeStyle} /> : <VisibilityOff style={passEyeStyle} />}
                </div>
            </div>
            {Error && <span style={{ color: "red", fontSize: "12px" }} className='err-help-text'>{HelpText}</span>}
        </div>)
    }

}

export default InputCom