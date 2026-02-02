import React, { useEffect, useState } from 'react';

const MovieRow = ({ title, fetchURL }) => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        fetch(fetchURL)
            .then(res => res.json())
            .then(data => setMovies(data.titles)) 
            .catch(err => console.log(err));
    }, [fetchURL]);

    return (
        <div className='my-10'>
            <h2 className='text-2xl font-bold mb-4 px-8'>{title}</h2>
            <div className='flex overflow-x-scroll scrollbar-hide px-8 gap-4'>
                {movies.map((movie) => (
                    <div key={movie.id} className='min-w-[200px] cursor-pointer hover:scale-105 transition-transform'>
                        
                        <img 
                            src={movie.primaryImage?.url} 
                            alt={movie.primaryTitle} 
                            className='rounded-lg h-[300px] w-full object-cover'
                        />
                        <p className='mt-2 text-sm font-semibold'>{movie.primaryTitle}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MovieRow;