import React from "react";

const Section2Element = ({ src, alttxt }) => {
  return (
    <div className="flex flex-col items-center ">
      <img
        src={src}
        alt=""
        className="rounded-full h-25 flex justify-between items-center hover:border-3 border-[#0E382C]"
      />

      <h3 className="text-center mt-2 font-semibold">{alttxt}</h3>
    </div>
  );
};

export default Section2Element;
