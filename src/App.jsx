import React, { useState } from "react";
import person from "./data.js";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

function App() {
  const [index, setIndex] = useState(0);
  const { id, name, job, image, text } = person[index];

  const nextPerson = () => {
    setIndex((prevIndex) => (prevIndex + 1) % person.length);
  };

  const prevPerson = () => {
    setIndex((prevIndex) => (prevIndex - 1 + person.length) % person.length);
  };

  const randomPerson = () => {
    const randomIndex = Math.floor(Math.random() * person.length);
    setIndex(randomIndex);
  };

  return (
    <div
      className=" flex flex-col items-center justify-center min-h-screen "
      key={id}
    >
      <div className="w-160 p-15 flex justify-center flex-col items-center shadow-xl rounded-lg select-none">
        <div className="bg-violet-500 size-35 rounded-full relative mb-4">
          <img
            src={image}
            alt={name}
            className="size-34 object-cover rounded-full absolute  top-1 right-2"
          />
          <div className="absolute top-2 -left-2 p-2 rounded-full bg-violet-500 ">
            <Quote size={24} className="  left-0 text-white fill-amber-50" />
          </div>
        </div>
        <h3 className="capitalize text-2xl mb-2">{name}</h3>
        <p className="mb-6 uppercase font-bold text-[14px] text-violet-500">
          {job}
        </p>
        <p className=" text-center mb-7">{text}</p>
        <div className="flex gap-5 mb-6">
          <ChevronLeft
            size={34}
            onClick={prevPerson}
            className="cursor-pointer"
            type="button"
          />
          <ChevronRight
            size={34}
            onClick={nextPerson}
            className={`cursor-pointer `}
            type="button"
          />
        </div>
        <button
          className="px-6 py-1 text-violet-500 bg-violet-50 rounded-lg font-bold cursor-pointer hover:bg-violet-200"
          onClick={randomPerson}
        >
          Suprise me
        </button>
      </div>
    </div>
  );
}

export default App;
