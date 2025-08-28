import React, { useState, useMemo } from "react";
import { images, descriptions } from "../data";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const getRandomNumber = () => Math.floor(Math.random() * 41) - 20;

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Pre-generate random rotations for each image (so they stay consistent)
  const rotations = useMemo(
    () => images.map(() => getRandomNumber()),
    [images.length]
  );

  return (
    // container
    <div className="relative">
      {/* Slider */}
      <div className="flex gap-x-20 lg:items-start items-center lg:flex-row flex-col">
        {/* Images */}
        <div className="relative sm:w-[400px] sm-h[400px] w-[300px] h-[300px]">
          {images.map((image, i) => (
            <div key={i}>
              <img
                src={image}
                alt=""
                className={`absolute w-full h-full object-cover rounded-3xl shadow-2xl z-10 transition-all duration-300 ${
                  currentIndex === i
                    ? "opacity-100 delay-200"
                    : "opacity-10"
                }`}
                style={{
                  transform: `rotate(${currentIndex === i ? 0 : rotations[i]}deg)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Descriptions */}
        <div className="relative sm:w-[400px] sm-h[400px] w-[300px] h-[300px] mt-22 lg:mt-5">
          {descriptions.map((description, i) => (
            <p
              key={i}
              className={`absolute text-center sm:text-xl text-gray-600 transition-all duration-300 ${
                currentIndex === i
                  ? "opacity-100 delay-200"
                  : "opacity-0"
              }`}
            >
              {description}
            </p>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="absolute bottom-0 lg:-bottom-20 left-1/2 -translate-1/2 flex gap-5">
        <button
          className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:translate-x-[-1px] transition-colors duration-200 rounded-full cursor-pointer"
          onClick={() =>
            setCurrentIndex((prev) =>
              prev === 0 ? images.length - 1 : prev - 1
            )
          }
        >
          <FaArrowLeft />
        </button>
        <button
          className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:translate-x-[1px] transition-colors duration-200 rounded-full cursor-pointer"
          onClick={() =>
            setCurrentIndex((prev) =>
              prev === images.length - 1 ? 0 : prev + 1
            )
          }
        >
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Slider;