import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';


const Header = () => {
    return (
        <div className='flex justify-center items-center flex-col gap-3'>
            <img src={logo} alt="logo of the company" />
            <p className='text-accent'>Journalism without Fear or Favour</p>
            <p className='text-semibold text-accent'>{format(new Date(), 'EEEE, MMMM d, yyyy') }</p>
        </div>
        
    );
};

export default Header;