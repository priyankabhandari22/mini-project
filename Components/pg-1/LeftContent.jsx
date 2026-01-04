import React from "react";

import { ArrowUpRight } from "lucide-react";
const LeftContent = () => {
    return (
        <div className="h-full  w-1/3 px-15">
            <div>
                <h4 className="py-2 px-1 text-5xl font-bold mb-10 leading-tight">
                    Prospective <span className="bg-gray-100 rounded-4xl ">customer</span> <br />
                    segmentation
                </h4>
                <p className=" text-lg text-gray-600">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
                    obcaecati excepturi nesciunt, fuga libero corrupti possimus non quam.
                </p>
            </div>
            <div className="">
                <ArrowUpRight 
                    size={80}
                    className="w-16 h-16 absolute bottom-1 left-22"
                />
            </div>
        </div>
    );
};

export default LeftContent;
