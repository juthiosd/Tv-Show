import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Banner from '../Components/Banner';

const MainLayouts = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            
            
        </div>
    );
};

export default MainLayouts;

//https://api.imdbapi.dev/titles?types=MOVIE&startYear=2025