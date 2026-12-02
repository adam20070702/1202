import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Card2 from '../components/Card2'

export default function SingleProduct() {
    let params = useParams()
    const [item, setItem] = useState(null)
    useEffect(() => {
        fetch("https://localhost:7082/api/Tipusok/" + params.id)
            .then(response => response.json())
            .then(data => {
                setItem(data)
            })
    }, [params.id])
    return (
        <>
            <div className='container'>
                <div className='container'>
                    {item && <Card2 item={item}/>}
                </div>
            </div>
        </>
    )
}