import React from "react";
import { ArrowRight } from "lucide-react";
import RightcardContent from "./RightcardContent";

const RightCard1 = () => {
  return (
    <div className=" h-full w-60  rounded-4xl overflow-hidden relative">
      <img
        className="h-full w-full object-cover"
        src="https://i.pinimg.com/1200x/32/98/04/3298048c71e12034d36bf4bcdcec787c.jpg"
      />
      < RightcardContent/>
    
    </div>
  );
};

export default RightCard1;
