import React, { Suspense } from 'react';
import Categories from '../Pages/Categories';
import NewsCategories from '../NewsCategories';

const LeftAside = () => {
    return (
        <div>
            <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
                <NewsCategories></NewsCategories>
            </Suspense>
           
        </div>
    );
};

export default LeftAside;