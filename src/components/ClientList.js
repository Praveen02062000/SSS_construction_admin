import React, { useEffect, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import "./Comstyle/client.css";


function ClientList({ currentFun, client, search }) {
    const [cltdata, setcltdata] = useState([]);
    const [searchtext, setsearcttext] = useState("")

    function SearchClient(value) {
        let data = []
        for (let i = 0; i < client.length; i++) {
            if (client[i].name.includes(value.toLowerCase())) {
                data.push(client[i])
            }
        }
        setcltdata(data)
    }

    function SingleClientComponent() {
        return cltdata.map((clt) => {
            return (
                <div
                    className='single-com'
                    key={clt.id}
                    onClick={() => {
                        currentFun(clt);
                        setsearcttext("")

                    }
                    }
                >
                    <div className='logo-dp'>
                        <h2>{clt.name[0].toUpperCase()}</h2>
                    </div>
                    <div className='details-clt'>
                        <h6>{clt.name.toUpperCase()}</h6>
                        <p>{clt.mail}</p>
                    </div>
                    <div className='status-clt'>
                        {!clt.replystatus && <div className='status'></div>}
                    </div>
                </div>
            )
        })
    }


    useEffect(() => {
        setcltdata(client)
    }, [client])
    return (
        <div className='message-list'>
            <div className='search-clt'>
                <div className='search-logo'>
                    <SearchIcon style={{ fontSize: "24px", marginTop: "5px", color: "white" }} />
                </div>
                <input
                    type='text'
                    onChange={(e) => {
                        SearchClient(e.target.value)
                        setsearcttext(e.target.value);
                    }
                    }
                    placeholder='Search'
                    value={searchtext}
                />
            </div>
            <div className='list-con'>
                <SingleClientComponent />
            </div>
        </div>
    )
}

export default ClientList