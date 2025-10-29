import React,{useState} from 'react';
export default function F(){
    const[height,setHeight]=useState();
    const[weight,setWeight]=useState();
    const[bmi,setBmi]=useState();
    const calculateBmi=()=>{
        const h=height/100;
        const w=weight;
        const bmiValue=(w/(h*h)).toFixed(2);
        setBmi(bmiValue);
    }
    return(
        <div>
            <h2>Calculate BMI</h2>
            <input type="number" placeholder="Height in cm" value={height} onChange={(e)=>setHeight(e.target.value)}/><br/>
            <input type="number" placeholder="Weight in kg" value={weight} onChange={(e)=>setWeight(e.target.value)}/><br/>
            <button onClick={calculateBmi}>Calculate BMI</button>
            {bmi && <h3>Your BMI is: {bmi}</h3>}
            </div>

    )
}