import React, { useEffect, useState } from 'react';
import MainLogo from "../../assets/mainlogo.png";
import { Spinner } from 'react-bootstrap';
import Navbar from '../Navbar';
import "../../styles/Mainclient.css";
import ClientList from '../ClientList';
import MessageIcon from '@mui/icons-material/Message';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import DownloadIcon from '@mui/icons-material/Download';
import CreateIcon from '@mui/icons-material/Create';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import { Backspace, ArrowBack, Person } from '@mui/icons-material';


function ClientMessage() {
    const [load, setload] = useState(true);
    const [currentmsg, setcurrentmsg] = useState([]);
    const [menuflag, setmenuflag] = useState(false);
    const [to, setto] = useState("")
    const [client, setclient] = useState(
        [
            {
                id: 1,
                name: "praveen kumar",
                mail: "praveencattie@gmail.com",
                message: [
                    {
                        id: 1,
                        msg: "Sometimes construction sites are referred to as ‘building sites’. This usually implies that buildings or houses are being constructed, whereas ‘construction site’ covers a wider scope of work. This could refer to anything from a house extension to a landscaping project, road or bridge construction or a huge engineering project, such as the Crossrail development or the creation of a new power station.",
                        img: [
                            {
                                id: 1,
                                link: "https://www.goconstruct.org/media/ec0pubko/hbf-construction-work-on-a-redrow-site-min.jpg?anchor=center&mode=crop&width=455&height=295&rnd=132659746009270000"
                            },
                            {
                                id: 2,
                                link: "https://www.goconstruct.org/media/ec0pubko/hbf-construction-work-on-a-redrow-site-min.jpg?anchor=center&mode=crop&width=455&height=295&rnd=132659746009270000"
                            },
                            {
                                id: 1,
                                link: "https://www.goconstruct.org/media/ec0pubko/hbf-construction-work-on-a-redrow-site-min.jpg?anchor=center&mode=crop&width=455&height=295&rnd=132659746009270000"
                            },
                            {
                                id: 2,
                                link: "https://www.goconstruct.org/media/ec0pubko/hbf-construction-work-on-a-redrow-site-min.jpg?anchor=center&mode=crop&width=455&height=295&rnd=132659746009270000"
                            }, {
                                id: 1,
                                link: "https://www.goconstruct.org/media/ec0pubko/hbf-construction-work-on-a-redrow-site-min.jpg?anchor=center&mode=crop&width=455&height=295&rnd=132659746009270000"
                            },
                            {
                                id: 2,
                                link: "https://www.goconstruct.org/media/ec0pubko/hbf-construction-work-on-a-redrow-site-min.jpg?anchor=center&mode=crop&width=455&height=295&rnd=132659746009270000"
                            }
                        ]
                    }
                ],
                date: "12/06/1998 7:55pm",
                replystatus: false
            },
            {
                id: 2, name: "kumar", mail: "lipickacattie@gmail.com", message: [], date: "28/07/3098 7:55pm", replystatus: false
            },
            {
                id: 3, name: "aarthi", mail: "aarthi@gmail.com", message: [], date: "12/06/1998 7:55pm", replystatus: false
            },
            {
                id: 4, name: "preethi", mail: "preethi@gmail.com", message: [], date: "12/06/1998 7:55pm", replystatus: true
            },
            {
                id: 5, name: "sheeba", mail: "sheeba@gmail.com", message: [], date: "12/06/1998 7:55pm", replystatus: true
            },
            {
                id: 6, name: "melba", mail: "melba2345@gmail.com", message: [], date: "12/06/1998 7:55pm", replystatus: true
            },
        ]
    )
    const [composeflag, setcomposeflag] = useState(false);

    function ComposeHandle() {
        setcomposeflag(!composeflag)
        setto(currentmsg[0].mail)
    }

    function CurrentClient(value) {
        setcurrentmsg([value])
    }

    function MenuHandle() {
        setmenuflag(!menuflag)
    }

    function DeleteClientMessage(id) {
        const Remaindata = client.filter((val) => {
            return val.id !== id;
        })
        setclient(Remaindata)
        setcurrentmsg([])
        setmenuflag(!menuflag)
    }

    function SearchClient(value) {
        const resultData = client.map((val) => {
            if (val.name.includes(value.toLowerCase())) {
                return resultData
            }
        })
        setclient(resultData)
    }

    function MBClientRetrun() {
        setcurrentmsg([])
    }

    function messageDisplay(data) {
        return data.map(val => {
            return (
                <div className='msg-det' key={val.id}>
                    <div className='msg-det-1'>
                        <p>{val.msg}</p>
                    </div>
                    <div className='msg-det-img'>
                        {val.img.map(valimg => {
                            return <div className='msg-img-det'>
                                <img src={valimg.link} />
                                <a className='btn btn-outline-primary' href={valimg.link} download>Download <DownloadIcon /></a>
                            </div>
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
                                <Navbar page={"cr"} />
                            </div>
                        </div>
                        <div className='main-chat-con'>
                            <div className='client-list'>
                                <ClientList search={SearchClient} currentFun={CurrentClient} client={client} />
                            </div>
                            <div className='msg'>
                                {currentmsg.length === 0 ?
                                    <div className='empty-msg'>
                                        <span>Select the client</span>
                                        <MessageIcon />
                                    </div> :
                                    <div className='non-empty-msg'>
                                        <div className='msg-head'>
                                            {/* <div className='msg-dp'>
                                                <h2>{currentmsg[0].name[0].toUpperCase()}</h2>
                                            </div> */}
                                            <div className='clt-main'>
                                                <span className="client-name">{currentmsg[0].name}</span>
                                                <span className='client-mail'>{currentmsg[0].mail}</span>
                                            </div>
                                            <div className='clt-menu'>
                                                <div className='menu-icon' title='menu' onClick={() => { MenuHandle() }}>
                                                    <MoreVertIcon />
                                                </div>
                                                {menuflag &&
                                                    <div className='menu-box'>
                                                        <span className='delete-clt' onClick={() => { DeleteClientMessage(currentmsg[0].id) }}>
                                                            Delete <DeleteOutlinedIcon />
                                                        </span>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                        {currentmsg[0].message.length > 0 && <div className='msg-body'>
                                            <div className='logo-side'>
                                                <div className='msg-person-dp'>
                                                    <span>{currentmsg[0].name[0].toUpperCase()}</span>
                                                </div>
                                            </div>
                                            <div className='msg-side'>
                                                <div className='msg-text'>
                                                    <p>{currentmsg[0].message[0].msg}</p>
                                                </div>
                                                <div className='msg-img'>
                                                    <img className='img-msg' src={currentmsg[0].message[0].img[0].link} />
                                                    <div className='download-msg-img'>
                                                        <a href="dfdfasdfsadfsaf" download>download <DownloadIcon /></a>

                                                    </div>
                                                </div>
                                                <div className='date-tinme-msg'>
                                                    <span>{currentmsg[0].date}</span>
                                                </div>
                                            </div>
                                        </div>}
                                        <div className='compo-con'>
                                            <div className='compo-btn'>
                                                <button onClick={() => { ComposeHandle() }} className='compo-btn-btn'><CreateIcon />Compose</button>
                                            </div>
                                            {composeflag && <div className='compo-box'>
                                                <div className='inner-box'>
                                                    <div className='box-head'>
                                                        <div className='box-head-title'>
                                                            <span>New Message</span>
                                                        </div>
                                                        <div className='box-close' onClick={() => { ComposeHandle() }}>
                                                            <CloseIcon />
                                                        </div>
                                                    </div>
                                                    <div className='box-subhead'>
                                                        <div className='msg-to'>
                                                            <span>To</span>
                                                            <input type='mail' value={to} onChange={(e) => { setto(e.target.value) }} />
                                                        </div>
                                                        <div className='msg-sub'>
                                                            <input type='text' placeholder='Subject' />
                                                        </div>
                                                    </div>
                                                    <div className='box-body'>
                                                        <textarea ></textarea>
                                                    </div>
                                                    <div className='send-btn'>
                                                        <button className='btn btn-primary'>Send <SendIcon fontSize='10px' /></button>
                                                    </div>
                                                </div>
                                            </div>}

                                        </div>
                                    </div>
                                }
                            </div>
                        </div>
                        <div className='main-chat-mb'>
                            {currentmsg.length === 0 && <div className='client-list-mb'>
                                <ClientList search={SearchClient} client={client} currentFun={CurrentClient} />
                            </div>}
                            <div className='msg-mb-con'>
                                {currentmsg.length > 0 &&
                                    <div className='msg-mb'>
                                        <div className='msg-head-mb'>
                                            <div className='msg-back' onClick={() => { MBClientRetrun() }}>
                                                <ArrowBack />
                                            </div>
                                            <div className='msg-menu' onClick={() => { MenuHandle() }}>
                                                <MoreVertIcon />
                                            </div>
                                            {menuflag &&
                                                <div className='menu-box'>
                                                    <span className='delete-clt' onClick={() => { DeleteClientMessage(currentmsg[0].id) }}>
                                                        Delete <DeleteOutlinedIcon />
                                                    </span>
                                                </div>
                                            }
                                        </div>
                                        <div className="sub-msg-head-mb">
                                            <div className='client-details'>
                                                <span className='msg-client-name'>
                                                    {currentmsg[0].name}
                                                </span>
                                                <span className='msg-client-email'>
                                                    {currentmsg[0].mail}
                                                </span>
                                            </div>
                                            <div className='msg-date-time-mb'>
                                                <span>{currentmsg[0].date.split(" ")[0]}</span>
                                                <span>{currentmsg[0].date.split(" ")[1]}</span>
                                            </div>
                                        </div>
                                        <div className='msg-body-mb'>
                                            <div className='msg-details-mb'>
                                                <div className='account-logo'>
                                                    <Person />
                                                </div>
                                                <div className='msg-mb-con'>
                                                    {messageDisplay(currentmsg[0].message)}
                                                </div>
                                            </div>
                                        </div>
                                        <div className='compo-btn-mb'>
                                            <button onClick={() => { ComposeHandle() }} className='btn btn-warning'>Compose <CreateIcon /></button>
                                            <div style={composeflag ? { left: "0px" } : { left: "-700px" }} className='msg-reply-con'>
                                                <div className='box-head'>
                                                    <div className='box-head-title'>
                                                        <span>New Message</span>
                                                    </div>
                                                    <div className='box-close' onClick={() => { ComposeHandle() }}>
                                                        <CloseIcon />
                                                    </div>
                                                </div>
                                                <div className='box-subhead'>
                                                    <div className='msg-to'>
                                                        <span>To</span>
                                                        <input type='mail' value={to} onChange={(e) => { setto(e.target.value) }} />
                                                    </div>
                                                    <div className='msg-sub'>
                                                        <input type='text' placeholder='Subject' />
                                                    </div>
                                                </div>
                                                <div className='box-body'>
                                                    <textarea ></textarea>
                                                </div>
                                                <div className='send-btn'>
                                                    <button className='btn btn-primary'>Send <SendIcon fontSize='10px' /></button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                }
                            </div>
                        </div>
                        <div className='mb-nav'>
                            <Navbar page={"cr"} />
                        </div>

                    </div>

                </>
            }


        </div >
    )
}

export default ClientMessage