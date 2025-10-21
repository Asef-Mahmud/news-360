import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center justify-center  gap-3 bg-base-200 p-3'>
            <p className='text-base-100 bg-secondary py-2 px-3'>Latest</p>
            <Marquee className='flex gap-10' pauseOnHover={true} speed={40}>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente placeat cumque repellat earum quia totam delectus, ullam dolore?</p>
                <p>kajskasfjkahskjdhasldhalskdhalskdjiwhdihaslkdhklasd klnklsajdkljwkljaskl kjkjdlksajdkwjijk kjaslkdjaslkdj</p>
            </Marquee>
            
        </div>
    );
};

export default LatestNews;