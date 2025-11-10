import React from 'react';
import timelapse from "../assets/vecteezy_the-milky-way-over-the-ocean-time-lapse_33287003.mp4";
export default function Home() {
  return (
    <div className="home-container">
      <video 
        autoPlay 
        muted 
        loop 
        className="background-video"
        type="video/mp4"
      >
        <source src={timelapse} type="video/mp4" />
        {/* <a href="https://www.vecteezy.com/free-videos/timelapses">Timelapses Stock Videos by Vecteezy</a> */}
      </video>
      
      <div className="overlay">
        <h1 className="home-title">Aliens Haunting The World</h1>
        <p className="home-subtitle">
          Get ready to uncover the terrifying truth lurking in our skies and among us...
        </p>
      </div>
    </div>
  );
}