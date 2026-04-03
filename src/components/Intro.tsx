
import SplitText from './SplitText';
import React, { useEffect, useState } from 'react'
const Intro = () => {

     const [text, setText] = useState("Hello..");

     useEffect(() => {
       const timer = setTimeout(() => {
         setText("नमस्कार 🙏..");
       }, 1000); // 1 sec baad change

       return () => clearTimeout(timer);
     }, []);
  return (
    <div className=" h-screen flex justify-center items-center ">
      <SplitText
        key={text}
        text={text}
        className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl  font-semibold text-center"
        delay={50}
        duration={1}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
      />
      
    </div>
  );
}

export default Intro










