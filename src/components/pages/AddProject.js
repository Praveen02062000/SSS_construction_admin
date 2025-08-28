import React, { useEffect, useState, useRef } from 'react';
import "../../styles/addp.css";
import MainLogo from "../../assets/mainlogo.png";
import { Button, Spinner, Form, FloatingLabel, Alert, Card } from 'react-bootstrap';
import PreviewIcon from '@mui/icons-material/Preview';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import Navbar from '../Navbar';
import Previewproject from './Previewproject';
import AlertBox from '../AlertBox';
import { useSelector, useDispatch } from 'react-redux';
import { AddProjectDB, setAddProjectLoader } from '../../Reducers/Reducer';





function AddProject() {
    const [load, setload] = useState(false);
    const [thumbImage, setThumbImage] = useState({ id: "", data: "", value: "" });
    const [date, setdate] = useState({ start: "", end: "" });
    const [SingledataImage, setSingledataImage] = useState({ id: "", data: "", value: "" })
    const [ImageData, setImageData] = useState([]);
    const [currentDate, setcurrentDate] = useState({ date: "" });
    const [title, settitle] = useState("");
    const [size, setsize] = useState("");
    const [location, setlocation] = useState("");
    const [Description, setDescription] = useState("");
    const [about, setabout] = useState("");
    const thumbUpload = useRef(null);
    const ImageProjectUpload = useRef(null);
    const [preview, setpreview] = useState(false);
    const [resetconfirm, setResetconfrim] = useState(false);
    const AddProjectLoad = useSelector((state) => state.civilcon.AddProjectLoad)
    const dispatch = useDispatch();


    function findDayCal(start, end) {
        const currentYear = new Date().getFullYear()
        let monthDay = [31, currentYear % 4 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
        const startDates = start.split("-");
        const endDates = end.split("-");
        if (startDates[1] === endDates[1] && startDates[0] === endDates[0]) {
            let startmonDays = monthDay[Number(startDates[1]) - 1] - Number(startDates[2]);
            let endmonDays = monthDay[Number(endDates[1]) - 1] - Number(endDates[2]);
            //console.log(startmonDays - endmonDays)
            let date = startmonDays - endmonDays
            if (date < 0) {
                return { count: "invalid dates" }
            }
            return { count: startmonDays - endmonDays }
        } else if (Number(startDates[1]) < Number(endDates[1]) && Number(startDates[0]) === Number(endDates[0])) {
            let countday = 0;
            for (let i = Number(startDates[1]) + 1; i < Number(endDates[1]); i++) {
                // console.log(i - 1, monthDay[i - 1])
                countday += monthDay[i - 1];
                // console.log(countday);
            }
            let startmonDays = monthDay[Number(startDates[1]) - 1] - Number(startDates[2]);
            let endmonDays = Number(endDates[2]);
            //console.log(countday + startmonDays + endmonDays, countday)
            if (countday < 0) {
                return { count: "invalid dates" }
            }
            return { count: countday + startmonDays + endmonDays }

        } else if (Number(startDates[1]) > Number(endDates[1]) && Number(startDates[0]) < Number(endDates[0])) {


            if (Number(startDates[1]) === 12) {
                let countday = 0;

                for (let rev = Number(endDates[1]) - 1; rev > 0; rev--) {

                    countday += monthDay[rev - 1];
                    //console.log(monthDay[rev - 1]);
                }
                let startmonDays = monthDay[Number(startDates[1]) - 1] - Number(startDates[2]);
                let endmonDays = Number(endDates[2]);
                //console.log(startmonDays, endmonDays, countday)
                //console.log(countday + startmonDays + endmonDays, countday)
                return { count: countday + startmonDays + endmonDays }
            } else {
                let countday = 0;
                //let countday1 = 0
                for (let rev = Number(endDates[1]) - 1; rev > 0; rev--) {

                    countday += monthDay[rev - 1];
                    //console.log(monthDay[rev - 1]);
                }
                console.log(countday)
                for (let forward = Number(startDates[1]) + 1; forward <= 12; forward++) {
                    countday += monthDay[forward - 1];

                }
                //console.log(countday1);
                console.log(Number(startDates[1]) - 1)
                let startmonDays = monthDay[Number(startDates[1]) - 2] - Number(startDates[2]);
                let endmonDays = Number(endDates[2]);
                //console.log(startmonDays)
                return { count: countday + startmonDays + endmonDays }


            }
        } else {
            return { count: "invalid dates" }
        }
    }

    function DataUpload() {
        if (title && Description && findDayCal(date.start, date.end).count !== "invalid dates") {
            const dataCurrent = {
                id: 1,
                proTitle: title,
                proDes: Description,
                proThumb: [thumbImage],
                proDate: date,
                proLandsize: size,
                proLocation: location,
                ProCountDay: findDayCal(date.start, date.end),
                proImage: [{ id: 1, date: currentDate.date, img: ImageData }]
            }

            dispatch(AddProjectDB(dataCurrent))
            dispatch(setAddProjectLoader())
            ResetFormFun();

        }
    }

    function closeAlertReset() {
        setResetconfrim(false);
    }
    function openAlertReset() {
        setResetconfrim(true)
    }

    function ResetFormFun() {
        setThumbImage({ id: "", data: "", value: "" });
        setdate({ start: "", end: "" })
        setSingledataImage({ id: "", data: "", value: "" })
        setImageData([]);
        settitle("");
        setDescription("");
        setlocation("");
        setsize("")
        closeAlertReset();

    }

    function settercurrentDate() {
        const date = new Date();
        let dateIs = `${date.getDate() < 10 ? `0${date.getDate()}` : date.getDate()}/${date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1}/${date.getFullYear()}`;
        setcurrentDate({ date: dateIs })
    }
    function ThumbImageGetter(file) {
        const fs = new FileReader();
        fs.addEventListener('load', (data) => {
            setThumbImage({ id: 1, data: data.target.result, value: file.name })
        })
        fs.readAsDataURL(file)
    };
    function setterImageData() {
        const data = SingledataImage;
        setImageData([...ImageData, data]);
        setSingledataImage({ id: "", data: "", value: "" })
    }
    function ImagedataGetter(file) {
        const fs = new FileReader();
        fs.addEventListener('load', (ele) => {
            const countID = ImageData.length + 1;
            setSingledataImage({ id: countID, data: ele.target.result, value: file.name });
        });
        fs.readAsDataURL(file)
    }
    function dateHandle(type, ele) {
        switch (type) {
            case "start":
                setdate({ ...date, start: ele.target.value });
                break;
            case "end":
                setdate({ ...date, end: ele.target.value });
                break;
        }
    }
    function uploadHandle() {
        thumbUpload.current.click()
    }
    function imageuploadHandle() {
        ImageProjectUpload.current.click()
    }
    function removeThumb() {
        thumbUpload.current.value = ""
        setThumbImage({ id: "", data: "", value: "" })
    }
    function DeleteImageCon(id) {
        const RemainData = ImageData.filter((ele) => {
            return ele.id !== id;
        })
        setImageData(RemainData)
    }
    function ImageCardReturn() {
        return ImageData.map((Imagedata) => {
            return (
                <Card key={Imagedata.id} className='card-image'>
                    <Card.Img src={Imagedata.data} />
                    <Card.Footer className='card-foot'>
                        <Button onClick={() => { DeleteImageCon(Imagedata.id) }} variant='danger'>Delete</Button>
                    </Card.Footer>
                </Card>
            )
        })
    }

    function PreviewBack() {
        setpreview(false)
    }


    useEffect(() => {
        // setTimeout(() => {
        //     setload(false)
        // }, 500)
        settercurrentDate()

    }, [])
    return (

        <>  {preview ?
            <Previewproject
                Back={PreviewBack}
                data={{ title: title, about: about, thumb: thumbImage, currentdate: currentDate.date, des: Description, pro: date, ImageDatas: ImageData }}
            /> :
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
                                    <Navbar page={"ap"} />
                                </div>
                            </div>
                            {AddProjectLoad ?
                                <div className='uploading-con'>
                                    <Spinner variant='primary' />
                                    <span>Project Uploading</span>
                                </div> : <div className='add-pro-con'>
                                    <div className='header-addp'>
                                        <h3>Add New Project</h3>
                                        <div className='preview-btn'>
                                            <Button onClick={() => { setpreview(true) }} variant='warning'>Preview <PreviewIcon style={{ fontSize: "16px" }} /></Button>
                                        </div>
                                    </div>
                                    <div className='details-pro'>
                                        <div className='thumnail'>
                                            <div className='thum-title'>
                                                <span>Select the Thumbnail</span>
                                            </div>
                                            <div className='thumnail-con'>
                                                <div className='thum-image-con' onClick={() => { uploadHandle() }}>
                                                    <input type='file'
                                                        onChange={(e) => {

                                                            ThumbImageGetter(e.target.files[0])
                                                        }}
                                                        ref={thumbUpload}
                                                        style={{ display: "none" }}
                                                    />
                                                    <CloudUploadIcon />
                                                    <label>upload thumbnail</label>
                                                </div>
                                                {
                                                    thumbImage.data !== "" &&
                                                    <div className='thum-result'>
                                                        <div className='image-con'>
                                                            <img src={thumbImage.data} />
                                                        </div>
                                                        <div className='image-title'>
                                                            <span>{thumbImage.value}</span>
                                                        </div>
                                                        <div className='delete-con'>
                                                            <Button onClick={() => { removeThumb() }} variant='danger'><DeleteOutlinedIcon /></Button>
                                                        </div>
                                                    </div>
                                                }

                                            </div>
                                        </div>
                                        <div className='detail-form-thum'>
                                            <span>Project details</span>
                                            <div className='title-text'>
                                                <FloatingLabel
                                                    controlId="floatingInput"
                                                    label="Project Title"
                                                    className="mb-3 title-con"

                                                >
                                                    <Form.Control value={title} type="text" placeholder="" onChange={(e) => { settitle(e.target.value) }} />
                                                </FloatingLabel>
                                            </div>
                                            <div className='title-text'>
                                                <FloatingLabel
                                                    controlId="floatingInput"
                                                    label="Land Size (sqmtr)"
                                                    className="mb-3 title-con"


                                                >
                                                    <Form.Control value={size} type="number" placeholder="" onChange={(e) => { setsize(e.target.value) }} />
                                                </FloatingLabel>
                                            </div>
                                            <div className='title-text'>
                                                <FloatingLabel
                                                    controlId="floatingInput"
                                                    label="Location"
                                                    className="mb-3 title-con"


                                                >
                                                    <Form.Control value={location} type="text" placeholder="" onChange={(e) => { setlocation(e.target.value) }} />
                                                </FloatingLabel>
                                            </div>
                                            <div className='des'>
                                                <FloatingLabel controlId="floatingTextarea2" label="Description" className='mb-3 des-con'>
                                                    <Form.Control
                                                        as="textarea"
                                                        placeholder="Leave a comment here"
                                                        style={{ height: '100px' }}
                                                        onChange={(e) => { setDescription(e.target.value) }}
                                                        value={Description}
                                                    />
                                                </FloatingLabel>
                                            </div>

                                        </div>
                                        <div className='datepicker'>
                                            <span>Select the Date</span>
                                            <div className='date-con'>
                                                <div className='state-date'>
                                                    <Form.Group>
                                                        <Form.Label>Project started date</Form.Label>
                                                        <Form.Control type='date' onChange={(e) => { dateHandle("start", e) }} />
                                                    </Form.Group>
                                                </div>
                                                <div className='end-date'>
                                                    <Form.Group>
                                                        <Form.Label>Project ended date</Form.Label>
                                                        <Form.Control type='date' onChange={(e) => { dateHandle("end", e) }} />
                                                    </Form.Group>
                                                </div>
                                            </div>
                                            <div className='date-check'>
                                                {date.start && <Alert variant='secondary'>
                                                    Project started date {date.start}
                                                </Alert>}
                                                {date.end && <Alert variant='secondary'>
                                                    Project Ended date {date.end}
                                                </Alert>}
                                                {date.start !== "" && date.end !== "" &&
                                                    <div>
                                                        {findDayCal(date.start, date.end).count !== "invalid dates" ? <Alert variant='primary'>
                                                            Total Days to complete the project : {findDayCal(date.start, date.end).count}
                                                        </Alert> : <Alert variant='danger'>Date was invalid!</Alert>}
                                                    </div>
                                                }
                                            </div>

                                        </div>
                                        <div className='pro-image'>
                                            <span>Select project image</span>
                                            <div className='pro-image-con' onClick={() => { imageuploadHandle() }}>
                                                <input type='file'
                                                    onChange={(e) => {
                                                        ImagedataGetter(e.target.files[0])
                                                    }}
                                                    ref={ImageProjectUpload}
                                                    style={{ display: "none" }}
                                                />
                                                <CloudUploadIcon />
                                                <label>upload Images</label>
                                            </div>
                                            {SingledataImage.data && <Button className='add-btn' variant='warning' onClick={() => { setterImageData() }}>AddImage {`(${SingledataImage.value})`}</Button>}
                                            <div className='gallery-con'>
                                                <span>Today Date : {currentDate.date}</span>
                                                {ImageData.length > 0 && <div className='inner-gallery'>
                                                    {
                                                        ImageCardReturn()
                                                    }

                                                </div>}
                                            </div>
                                        </div>
                                        <div className='btn-project-action'>
                                            <button className='btn btn-primary' onClick={() => { DataUpload() }}>Add Project</button>
                                            <button className='btn btn-danger' onClick={() => { openAlertReset() }}>Form Reset</button>
                                        </div>
                                    </div>
                                    {resetconfirm && <AlertBox ReturnFlag={ResetFormFun} closeFun={closeAlertReset} alertText={"Do you want to reset the form ? "} title={"Confirm Reset"} />}


                                </div>}
                            <div className='mb-nav'>
                                <Navbar page={"ap"} />
                            </div>
                        </div>

                    </>
                }


            </div >}

        </>
    )
}

export default AddProject