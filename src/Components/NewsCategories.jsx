import React, { use } from 'react';
import { NavLink } from 'react-router';


const categoryPromise = fetch('/categories.json')
.then(response => response.json())



const NewsCategories = () => {
    const categories = use(categoryPromise)
    console.log(categories)
    
    
    return (
        <div>
            <h2 className='font-bold'>All Categories {categories.length}</h2>
            <div className='grid grid-cols-1 mt-5 gap-5'>
                {
                    categories.map(category => <NavLink to={`/category/${category.id}`} className='btn btn-bg-100 border-0 hover:btn-bg-200 font-semibold text-accent' key={category.id}>{category.name}</NavLink>)
                }
            </div>
        </div>
    );
};

export default NewsCategories;