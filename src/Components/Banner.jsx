import React from 'react';

const Banner = () => {
    return (
        <div>
            <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-3xl">
      <h1 className="mb-5 text-4xl font-bold">Unlimited movies, TV shows, and more</h1>
      <p className="mb-5 text-xl md:text-2xl">
        Starts at USD 2.99. Cancel anytime.
      </p>
      <p className="mb-5">Ready to watch? Enter your email to create or restart your membership.</p>
      <div className="flex flex-col md:flex-row gap-2 justify-center">
        <input 
            type="text" 
            placeholder="Email address" 
            className="input input-bordered input-lg w-full md:w-96 bg-black/40 text-white border-gray-500" 
        />
        <button className=" bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8">Get Started &gt;</button>
    </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;