import React, { useEffect, useState } from 'react';
import "../../styles/addp.css";
import MainLogo from "../../assets/mainlogo.png";
import { Spinner } from 'react-bootstrap';
import Navbar from '../Navbar';
import "../../styles/addu.css";
import { Button } from '@mui/material';
import ConstImage from "../../assets/const.png";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import InputCom from '../InputCom';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from '../../Firebase/Firebase';



function AddAdmin() {
    const [load, setload] = useState(false);
    const [Error, setError] = useState({
        email: { errFlag: false, type: "" },
        password: { errFlag: false, type: "" },
        confrim: { errFlag: false, type: "" }
    })
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [confirmpass, setconfirmpass] = useState("");
    const auth = getAuth(app);

    function EmailOutText(e) {
        setemail(e.target.value);
    }

    function PasswordText(e) {
        setpassword(e.target.value);
    }

    function ConfirmPasswordSetter(e) {
        setconfirmpass(e.target.value);
    }

    function CreateAccount() {
        createUserWithEmailAndPassword(auth, email, password).then((user) => {
            console.log(user.user.email)
        }).catch((err) => {
            console.log(err.message)
        })
    }




    function validationForm() {
        if (!email && !password && !confirmpass) {
            setError({
                email: { errFlag: true, type: "fill email-id field" },
                password: { errFlag: true, type: "fill the password field" },
                confrim: { errFlag: true, type: "fill the confirm password field" }
            })
        } else if (email && !password && !confirmpass) {
            setError({
                email: { errFlag: false, type: "" },
                password: { errFlag: true, type: "fill the password field" },
                confrim: { errFlag: true, type: "fill the confirm password field" }
            })
        } else if (email && password && !confirmpass) {
            setError({
                email: { errFlag: false, type: "" },
                password: { errFlag: false, type: "" },
                confrim: { errFlag: true, type: "fill the confirm password field" }
            })
        } else if (!email && password && confirmpass) {
            setError({
                email: { errFlag: true, type: "fill the email-id field" },
                password: { errFlag: false, type: "" },
                confrim: { errFlag: false, type: "" }
            })
        } else if (!email && !password && confirmpass) {
            setError({
                email: { errFlag: true, type: "fill email-id field" },
                password: { errFlag: true, type: "fill the password field" },
                confrim: { errFlag: false, type: "" }
            })
        }
        else if (!email && password && !confirmpass) {
            setError({
                email: { errFlag: true, type: "fill email-id field" },
                password: { errFlag: false, type: "" },
                confrim: { errFlag: true, type: "fill the confirm password field" }
            })
        }
        else if (!email) {
            setError({
                email: { errFlag: true, type: "fill the email-id field" },
                password: { errFlag: false, type: "" },
                confrim: { errFlag: false, type: "" }
            })
        }
        else if (!password) {
            setError({
                email: { errFlag: false, type: "" },
                password: { errFlag: true, type: "fill the password field" },
                confrim: { errFlag: false, type: "" }
            })
        }
        else if (!confirmpass) {
            setError({
                email: { errFlag: false, type: "" },
                password: { errFlag: false, type: "" },
                confrim: { errFlag: true, type: "fill the confirm password field" }
            })
        } else {
            // setError({
            //     email: { errFlag: false, type: "" },
            //     password: { errFlag: false, type: "" },
            //     confrim: { errFlag: false, type: "" }
            // })
            // const format = email.substring(email.length - 10, email.length);
            // alert(format)
            if (password !== confirmpass) {
                setError({
                    email: { errFlag: false, type: "" },
                    password: { errFlag: false, type: "" },
                    confrim: { errFlag: true, type: "confirm password was not matching!" }
                })
            } else {
                setError({
                    email: { errFlag: false, type: "" },
                    password: { errFlag: false, type: "" },
                    confrim: { errFlag: false, type: "" }
                })
                CreateAccount(email, password)
            }
        }
        // if (email.length === 0 && password.length === 0 && confirmpass.length === 0) {
        //     setError({ email: { errFlag: true, type: "Email is empty" }, password: { errFlag: true, type: "Password is empty" }, confrim: { errFlag: true, type: "Password is empty" } })
        // } else if (email.length > 0 && password.length === 0 && confirmpass.length === 0) {
        //     setError({ email: { errFlag: false, type: "" }, password: { errFlag: true, type: "Password is empty" }, confrim: { errFlag: true, type: "Password is empty" } })

        // }
    }


    useEffect(() => {
        setTimeout(() => {
            setload(false)
        }, 2000)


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
                                <Navbar page={"an"} />
                            </div>
                        </div>
                        <div className='add-user-con'>
                            <div className='addu-head'>
                                <h3>Add New Admin</h3>
                            </div>
                            <div className='addu-body'>
                                <div className='left-con'>
                                    <div className='inner-left-con'>
                                        <h1>Create New Account</h1>
                                        <p>For S3 Construction and Developers</p>
                                        <div className='admin-image'>
                                            <AccountCircleIcon style={{ fontSize: "100px" }} />
                                        </div>
                                    </div>
                                    <div className='acount-form'>

                                        <div className='email-con-a'>
                                            <InputCom Type={"text"} OutText={EmailOutText} Color={"white"} HelpText={Error.email.type} Error={Error.email.errFlag} Label={"Email-ID"} />
                                        </div>
                                        <div className='email-con-a'>
                                            <InputCom Type={"password"} OutText={PasswordText} Color={"white"} HelpText={Error.password.type} Error={Error.password.errFlag} Label={"Password"} />
                                        </div>
                                        <div className='email-con-a'>
                                            <InputCom Type={"password"} OutText={ConfirmPasswordSetter} Color={"white"} HelpText={Error.confrim.type} Error={Error.confrim.errFlag} Label={"Confirm Password"} />
                                        </div>

                                        <div className='password-con-a'>

                                        </div>

                                        <Button onClick={() => { validationForm() }} variant="contained">Create Account</Button>
                                    </div>
                                    <div className='img-con-acc'>
                                        <img src={ConstImage} />
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className='mb-nav'>
                            <Navbar page={"an"} />
                        </div>
                    </div>

                </>
            }


        </div>
    )
}

export default AddAdmin