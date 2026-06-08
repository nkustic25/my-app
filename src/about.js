import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export function About() {
  return (
    <div>
        <h1>About</h1>
        <nav>
            <Link to="service">Service</Link>&nbsp;&nbsp;
            <Link to="history">History</Link>&nbsp;&nbsp;
            <Link to="location">Location</Link>
        </nav>
        <Outlet />
    </div>
  );
}