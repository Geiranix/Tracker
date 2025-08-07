import React from "react";
import {FaEdit, FaTrash,FaArrowTrendUp } from "react-icons/fa"
import { MdOutlineTrendingUp, MdOutlineTrendingDown} from "react-icons/md";
import "./exerciseCard.css";


const ExerciseCard = () => {
  const exerciseArrays = [
    {
      title: "shoulder press",
      weight: 125,
      progressType: "negative",
      previous: 129,
      dateTime: "date",
    },
    {
      title: "chest press",
      weight: 124,
      progressType: "negative",
      previous: 143,
      dateTime: "date",
    },
    {
      title: "leg press",
      weight: 185,
      progressType: "negative",
      previous: 132,
      dateTime: "date",
    },
  ];
 return(
    <div className="exercise-layout" >
         {exerciseArrays.map(exercise=>(
            <div className="exerciseCard">
                <div className="title-section">
                    <h4>{exercise.title}</h4>
                    <div className="icon-wrapper">
                        <FaEdit/>
                         <FaTrash style={{color:"red"}}/>
                    </div>
                </div>
                <div className="weight-wrapper">
                    <div>
                         <h4>{exercise.weight}lbs</h4>
                    <h4> 3 sets x 8 reps</h4>
                    <span>Previous:</span>
                    </div>
                   <div className="progress-section">
                      {exercise.weight >exercise.previous ?
                         ( <div className="progress-poscard" >
                            <MdOutlineTrendingUp style={{color:"green"}}/>
                          <h5> (+ {exercise.weight - exercise.previous} lbs)({(((exercise.weight - exercise.previous)/100)*100)}%)</h5>
                          </div>) 
                          : 
                          (<div className="progress-negcard" >
                            <MdOutlineTrendingDown style={{color:"red"}}/>
                            <h5>  ({exercise.weight - exercise.previous}lbs)({(((exercise.weight - exercise.previous)/100)*100)}%)</h5>
                            </div> ) } 
                        <h4> {exercise.previous}lbs</h4>
                   </div>
                    
                </div>
                <div className="date"><h4>Last Session:{exercise.dateTime}</h4></div>
            </div>
         ))}   
    </div>
 )
};

export default ExerciseCard;
