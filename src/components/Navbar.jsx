import React from 'react'
import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <>
        <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
                {/* A logóra/címre kattintva a főoldalra ugrik */}


                <div className="navbar-nav ms-auto">
                    <NavLink to="/">
                        <button type="button" class="btn">Főoldal</button>
                    </NavLink>
                    <NavLink to="/ujtermek">
                        <button type="button" class="btn">Új termék</button>
                    </NavLink>
                </div>
            </nav>
    </>
  )
}
