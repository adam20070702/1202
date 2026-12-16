import axios from 'axios'
import React from 'react'

export default function UjTermek() {
  function bekuld(event)
  {
    event.preventDefault()
    let data = {
      kepek: event.target.kepek.value,
      megnevezes: event.target.megnevezes.value,
      leiras: event.target.leiras.value
    }
    axios.post("https://localhost:7082/api/UjTipusok/", data)
  }
  return (
    <div className='container'>
      <form onSubmit={bekuld}>
        <div className="form-group">
          <label for="kepek">Kép: </label>
          <input type="text" className="form-control" id="kepek" name="kepek"/>
        </div>
        <div className="form-group">
          <label for="megnevezes">Megnevezés: </label>
          <input type="text" className="form-control" id="megnevezes" name="megnevezes"/>
        </div>
        <div className="form-group">
          <label for="leiras">Leírás: </label>
          <input type="text" className="form-control" id="leiras" name = "leiras"/>
        </div>
        <br />
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  )
}
