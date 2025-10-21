import React from 'react';
import { BsInstagram, BsTwitterX } from 'react-icons/bs';
import { FaFacebook } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div>
            <h2 className='font-bold mb-5'>Find us On</h2>
            <div className="join join-vertical w-full">
                <button className="btn bg-base-100 join-item justify-start"><FaFacebook className='mr-3'></FaFacebook> Meta</button>
                <button className="btn bg-base-100 join-item justify-start"><BsTwitterX className='mr-3'></BsTwitterX>X</button>
                <button className="btn bg-base-100 join-item justify-start"><BsInstagram className='mr-3'></BsInstagram> Instagram</button>
            </div>
        </div>
    );
};

export default FindUs;