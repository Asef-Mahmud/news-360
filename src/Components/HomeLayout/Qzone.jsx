import React from 'react';
import swim from "../../assets/swimming.png";
import classRoom from "../../assets/class.png";
import play from '../../assets/playground.png';
import bck from '../../assets/bg.png';


const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h2 className='font-bold mb-5'>Q Zone</h2>
            <div className='space-y-3'>
                <div>
                    <img src={swim} alt="" />
                </div>
                <div>
                    <img src={classRoom} alt="" />
                </div>
                <div>
                    <img src={play} alt="" />
                </div>
                <div>
                    <img src={bck} alt="" />
                </div>

            </div>
            
        </div>
    );
};

export default Qzone;