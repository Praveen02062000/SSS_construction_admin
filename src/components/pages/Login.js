import React, { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import MainLogo from "../../assets/mainlogo.png";
import { useDispatch, useSelector } from 'react-redux';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { app } from "../../Firebase/Firebase";
import { LoginActionSetter } from '../../Reducers/Reducer';
import "../../styles/login.css";
import { Alert } from 'react-bootstrap';

function Login() {


    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [passViewFlag, setPassViewFlag] = useState(false);
    const [fielderr, setfielderr] = useState({ err: null });
    const [spanStyleflag, setspanStyleflag] = useState({ user: false, pass: false });
    const [classNameStyle, setclassNameStyle] = useState({ userspan: { on: "useron", off: "useroff" }, passspan: { on: "passon", off: "passoff" } });
    const [inputClassname, setInputclassName] = useState({ userinput: { err: "erruser", noterr: "noterruser" }, passinput: { err: "errpass", noterr: "noterrpass" } });
    const [materialIconStyle, setMaterialIconStyle] = useState({ passIcon: { fontSize: "19px", color: "darkblue" } })
    const { errMsg, errlogin } = useSelector(state => state.civilcon.auth);

    console.log(errMsg, errlogin)

    const dispatch = useDispatch()
    const auth = getAuth(app)
    const UserRef = useRef(null)

    function LoginAction(username, password) {
        const userdata = signInWithEmailAndPassword(auth, username, password)
        userdata.then((user) => {
            const resSend = { err: null, data: user }
            dispatch(LoginActionSetter(resSend))
        }).catch((err) => {
            const resSend = { err: err.code, data: null }
            dispatch(LoginActionSetter(resSend))
        })

    }
    function spanStyleSetter(place) {
        switch (place) {
            case "user":
                if (password.length === 0) {
                    setspanStyleflag({ user: true, pass: false });
                } else {
                    setspanStyleflag({ user: true, pass: true });
                }
                break;
            case "pass":
                if (username.length === 0) {
                    setspanStyleflag({ user: false, pass: true });
                } else {
                    setspanStyleflag({ user: true, pass: true });
                }
                break;
            default:
                if (username.length === 0 && password.length === 0) {
                    setspanStyleflag({ user: false, pass: false })
                } else if (username.length === 0) {
                    setspanStyleflag({ user: false, pass: true })
                } else if (username.length !== 0) {
                    setspanStyleflag({ ...spanStyleflag, user: true })
                }
                else if (password.length === 0) {
                    setspanStyleflag({ user: true, pass: false })
                }
                else if (password.length !== 0) {
                    setspanStyleflag({ ...spanStyleflag, pass: true })
                } else {
                    setspanStyleflag({ user: true, pass: true });
                }
                break;

        }
    }
    function FieldValidation() {

        if (username.length > 0 && password.length > 0) {
            setfielderr({ err: "success" })
            LoginAction(username, password)
        } else if (username.length === 0 && password.length > 0) {
            setfielderr({ err: "username is empty" })

        } else if (username.length > 0 && password.length === 0) {
            setfielderr({ err: "password is empty" })

        } else {
            setfielderr({ err: "all empty" })
        }
    }
    function AutoFocus() {
        UserRef.current.focus();
        setspanStyleflag({ ...spanStyleflag, user: true })
    }

    useEffect(() => {
        AutoFocus()
    }, [])

    return (
        <div className='login-main-con'>
            <div className='main-login-con'>
                <div className='left-con-login'>
                    <div className='login-form-con'>
                        <div className='login-logo'>
                            <img src={MainLogo} />
                            <span>S3 Construction and Developers</span>
                        </div>
                        <div className='login-title-main'>
                            <h3>Welcome Back!</h3>
                            <span>Please Log in to your account.</span>
                        </div>

                        <div className='login-form'>
                            <form className='login-form-main'>
                                <div className='username-con ' onClick={() => { spanStyleSetter("user") }}>
                                    <span className={spanStyleflag.user ? classNameStyle.userspan.on : classNameStyle.userspan.off}>USERNAME</span>
                                    <input ref={UserRef} className={fielderr.err === "username is empty" || fielderr.err === "all empty" ? inputClassname.userinput.err : inputClassname.userinput.noterr} type='email' onBlur={() => { spanStyleSetter("form") }} onChange={(e) => { setUsername(e.target.value) }} />
                                </div>
                                <div className='password-con ' onClick={() => { spanStyleSetter("pass") }}>
                                    <span className={spanStyleflag.pass ? classNameStyle.passspan.on : classNameStyle.passspan.off}>PASSWORD</span>
                                    <input className={fielderr.err === "password is empty" || fielderr.err === "all empty" ? inputClassname.passinput.err : inputClassname.passinput.noterr} onChange={(e) => { setPassword(e.target.value) }} onBlur={() => { spanStyleSetter("form") }} type={passViewFlag ? "text" : "password"} />
                                    <div className='password-view' onClick={() => { setPassViewFlag(!passViewFlag) }}>
                                        {passViewFlag ? <VisibilityIcon style={materialIconStyle.passIcon} /> : <VisibilityOffIcon style={materialIconStyle.passIcon} />}
                                    </div>
                                </div>
                                <div className='login-btn-con'>
                                    <button className='login-btn btn btn-primary' onClick={(e) => { e.preventDefault(); FieldValidation() }} >login</button>
                                </div>
                            </form>
                        </div>

                        {errlogin && <div className='err-con-login'>
                            <Alert variant='danger'>
                                {errMsg === "auth/invalid-email" && "Invalid credentials"}
                            </Alert>
                        </div>}

                    </div>
                </div>
                <div className='right-con-login'>
                    <div className='img-con-login'>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Login