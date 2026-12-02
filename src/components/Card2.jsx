import React from 'react'
import { Link } from 'react-router-dom';

export default function Card2(props) {
    return (
        <div key={props.item.id} className="card" style={{ width: "18rem", margin: "5px" }}>
            
            <div className="card-body">
                <img src={props.item.kepek} className="card-img-top" style={{ marginTop: "10px" }} alt={props.item.megnevezes} />
                <h5>{props.item.megnevezes}</h5>
                <p>{props.item.leiras}</p>
                
            </div>
        </div>
    )
}
