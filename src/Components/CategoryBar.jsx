import React from 'react';

const CategoryBar = () => {
    return (
        
            <div className="flex gap-8 p-8 text-gray-400 font-semibold border-b border-gray-800">
    <span className="text-white border-b-2 border-red-600 cursor-pointer">Trending</span>
    <span className="hover:text-white cursor-pointer">Movie</span>
    <span className="hover:text-white cursor-pointer">Series</span>
    <span className="hover:text-white cursor-pointer">Animation</span>
</div>
        
    );
};

export default CategoryBar;