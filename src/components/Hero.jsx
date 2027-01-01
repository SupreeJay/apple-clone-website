import { useEffect, useRef } from "react";
const Hero = () => {

    const videoRef = useRef(null);
    useEffect(() => {
        if (videoRef.current) videoRef.current.playbackRate = 2;
    }, []);

  return (
   <section id="hero">
    <div className="container">
        <h1> MacBook Pro </h1>
        <img src="/title.png" alt="MacBook Title"/>
        <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />
        <button> Buy </button>
        <p> from $1,599  or $133/mo for 12 months</p>
    </div>
   </section>
  )
}

export default Hero