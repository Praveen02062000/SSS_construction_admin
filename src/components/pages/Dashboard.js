import React, { useEffect, useState } from 'react';
import "../../styles/dash.css";
import house from "../../assets/const.png"
import MainLogo from "../../assets/mainlogo.png";
import Card from 'react-bootstrap/Card';
import SearchIcon from '@mui/icons-material/Search';
import { Button, ButtonGroup, Spinner } from 'react-bootstrap';
import { msgData } from '../../data/message';
import Navbar from '../Navbar';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const [load, setload] = useState(true);
    const date = new Date();
    const { user } = useSelector(state => state.civilcon.auth);
    const navigate = useNavigate()



    function setTimeDateDash() {
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        let FullStr = `${days[date.getDay()]} ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
        return FullStr
    }

    function NavigatePages(path) {
        navigate(path)
    }

    useEffect(() => {
        setTimeout(() => {
            setload(false)
        }, 0)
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
                                <Navbar page={"dash"} />
                            </div>
                        </div>
                        <div className='main-dash-con'>
                            <div className='mb-title'>
                                <img src={MainLogo} alt='s3 con' />
                                <span>S3 Construction and Developers</span>
                            </div>
                            <div className='dash-title'>
                                <h1>Dashboard</h1>
                            </div>
                            <div className='top-con'>
                                <div className='greet-con'>
                                    <h3>Hello, {user}</h3>
                                    <p>Today {setTimeDateDash()}</p>
                                </div>
                                <div className='add-con'>
                                    <div className='add-pro'>
                                        <Button onClick={() => { NavigatePages("/s3/addProject") }} variant='dark'>Add New Project</Button>
                                    </div>
                                </div>
                            </div>
                            <div className="ana-con">
                                <Card text='white' className="mb-2 mini-con">
                                    <Card.Header>
                                        Projects
                                    </Card.Header>
                                    <Card.Body>
                                        <Card.Title>
                                            Total projects<br /> 30
                                        </Card.Title>

                                    </Card.Body>
                                    <Card.Footer>
                                        <Button onClick={() => { NavigatePages("/s3/projects") }} variant='primary'>Click</Button>
                                    </Card.Footer>
                                </Card>
                                <Card text='white' className="mb-2 mini-con">
                                    <Card.Header>
                                        Client Message
                                    </Card.Header>
                                    <Card.Body>
                                        <Card.Title>
                                            Total Message<br /> 30
                                        </Card.Title>
                                    </Card.Body>
                                    <Card.Footer>
                                        <Button onClick={() => { NavigatePages("/s3/ClientMessage") }} variant='primary'>Click</Button>
                                    </Card.Footer>
                                </Card>


                            </div>
                            {/* <div className='msg-con'>
                                <div className='search-msg-con'>
                                    <div className='search-input'>
                                        <input placeholder='search client name' />
                                        <div className='search-icon'>
                                            <SearchIcon />
                                        </div>
                                    </div>
                                </div>


                            </div> */}
                        </div>
                        <div className='mb-nav'>
                            <Navbar page={"dash"} />
                        </div>
                    </div>
                </>
            }


        </div >
    )
}

export default Dashboard