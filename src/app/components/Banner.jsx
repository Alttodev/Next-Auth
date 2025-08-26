import React from "react";


function Banner() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Video section */}
        <video
          autoPlay
          loop
          muted
          className="col-span-1 md:col-span-2 w-full h-full object-cover"
        >
          <source
            src="https://marcello.qodeinteractive.com/wp-content/uploads/2022/06/video-home-2-3.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Banner content section */}
        <div className="banner-background-color flex flex-col justify-center items-center p-6 text-white">
          <div className="w-full max-w-[300px] text-center md:text-start text-xl md:text-3xl lg:text-4xl font-extrabold  leading-tight">
            NUMBER ONE PIZZA PLACE IN THE CITY
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
