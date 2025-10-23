"use client";

import { useEffect, useState } from "react";
import Character from "./Character";

const API_BASE_URL = "https://thesimpsonsapi.com/api";

export default function SimpsonsPage() {
    const [index, setIndex] = useState(1);
    //   const listOfUrls = [];

    //   for (let i = 1; i <= 100; i++) {
    //     listOfUrls.push();
    //   }

    const moveRight = () => {
        if(index == 1){
            return;
        }else{
            setIndex(index-1);
        }
    }

    const moveLeft = () => {
        if(index == index.max){
            return;
        }else{
            setIndex(index+1);
        }
    }

    return (
            <div className="flex flex-col gap-4">
                <input
                    type="number"
                    min="1"
                    max="10"
                    className="border text-xl"
                    onChange={(e) => {
                        setIndex(e.target.value);
                    }}
                />
                <hr />
                
                <div className="flex row-3 gap-10 justify-center items-center">
                    <Character className="flex" url={`${API_BASE_URL}/characters/${index}`}></Character>
                    <button className="flex justify-center h-10 w-30 bg-rose-500 text-2xl text-white rounded-full hover:bg-rose-600" onClick={moveRight}>
                    Anterior
                </button>
                    <button className="flex justify-center h-10 w-30 bg-rose-500 text-2xl text-white rounded-full hover:bg-rose-600" onClick={moveLeft}>
                    Siguiente
                </button>
                
                </div>
                
            </div>
    );
}