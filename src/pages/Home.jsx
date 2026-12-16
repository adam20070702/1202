import React, { useState, useEffect } from 'react'
import Card from '../components/Card'
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';

export default function Home(props) {
    const [adatok, setAdatok] = useState([])
    useEffect(() => {
        axios.get('https://localhost:7082/api/Tipusok')
            .then(response => {
                setAdatok(response.data)
            })

    }, [])

    return (
        <>
            <h1>Típusok</h1>
            <div className='container'>

                <div className='row'>
                    {adatok.map((item) => <Card item={item} />)}
                </div>
            </div>
        </>
    )
}
