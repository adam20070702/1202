import React from 'react'
import { Link } from 'react-router-dom';

export default function Card(props) {
    return (
        <div key={props.item.id} className="card" style={{ width: "18rem", margin: "5px" }}>
            <Link to={"/tipus/" + props.item.id}>
    <img src={props.item.kepek} className="card-img-top" style={{ marginTop: "10px" }} alt={props.item.megnevezes} />
</Link>
            <div className="card-body">
                <h5>{props.item.megnevezes}</h5>
                <p>{props.item.leiras}</p>
                
            </div>
        </div>
    )
}
