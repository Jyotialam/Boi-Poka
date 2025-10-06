import React from "react";
import bookImg from "../../assets/pngwing1.png";

const Banner = () => {
  return (
    <div className="mx-5 bg-[#1313130d] rounded-2xl p-10 mt-[50px] mb-[100px] flex justify-between items-center md:flex-row flex-col">
      <div className=" space-y-5 md:w-[50%]">
        <h1 className="text-[50px]">Books to freshen up your bookshelf</h1>
        <button className="btn rounded-lg py-6 px-8 bg-[#23BE0A] text-white">View The List</button>
      </div>
      <div className=" flex justify-end items-center md:w-[50%]">
        <img className="w-[300px] h-[350px]" src={bookImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;
