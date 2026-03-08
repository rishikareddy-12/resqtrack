"use client";
import { useState } from "react";

export default function Home() {

  const [bp,setBp]=useState("");
  const [sugar,setSugar]=useState("");
  const [temp,setTemp]=useState("");
  const [weight,setWeight]=useState("");
  const [height,setHeight]=useState("");

  const [bmi,setBmi]=useState("");
  const [risk,setRisk]=useState("");

  const checkHealth=()=>{

    const h=Number(height)/100;
    const bmiValue=Number(weight)/(h*h);

    setBmi(bmiValue.toFixed(2));

    let riskLevel="Normal ✅";

    if(Number(bp)>140||Number(sugar)>180||Number(temp)>38||bmiValue>30){
      riskLevel="High Risk ⚠️";
    }
    else if(Number(bp)>120||Number(sugar)>140||bmiValue>25){
      riskLevel="Warning ⚠";
    }

    setRisk(riskLevel);

    const report={
      bp,sugar,temp,bmi:bmiValue.toFixed(2),risk:riskLevel,time:new Date().toLocaleString()
    };

    localStorage.setItem("healthReport",JSON.stringify(report));
  };

  const sendAlert=()=>{
    alert("Emergency Alert Sent 🚑");
  };

  const viewReport=()=>{
    const data=localStorage.getItem("healthReport");
    if(data){alert(data);}
  };

  return(

<div className="min-h-screen bg-blue-50 flex items-center justify-center">

<div className="bg-white shadow-lg rounded-xl p-8 w-96 text-center">

<h1 className="text-3xl font-bold text-blue-600">ResQTrack</h1>
<p className="text-gray-500 mb-6">AI Health Monitoring System</p>

<input className="border p-2 w-full mb-3" placeholder="Blood Pressure"
value={bp} onChange={(e)=>setBp(e.target.value)}/>

<input className="border p-2 w-full mb-3" placeholder="Blood Sugar"
value={sugar} onChange={(e)=>setSugar(e.target.value)}/>

<input className="border p-2 w-full mb-3" placeholder="Temperature"
value={temp} onChange={(e)=>setTemp(e.target.value)}/>

<input className="border p-2 w-full mb-3" placeholder="Weight (kg)"
value={weight} onChange={(e)=>setWeight(e.target.value)}/>

<input className="border p-2 w-full mb-3" placeholder="Height (cm)"
value={height} onChange={(e)=>setHeight(e.target.value)}/>

<button
className="bg-blue-600 text-white px-4 py-2 rounded w-full"
onClick={checkHealth}
>
Check Health
</button>

{bmi && <p className="mt-4 font-semibold">BMI: {bmi}</p>}
{risk && <p className="text-lg mt-2">{risk}</p>}

{risk==="High Risk ⚠️" &&(
<button
className="bg-red-600 text-white px-4 py-2 mt-3 rounded w-full"
onClick={sendAlert}
>
Emergency Alert 🚑
</button>
)}

<button
className="bg-gray-700 text-white px-4 py-2 mt-3 rounded w-full"
onClick={viewReport}
>
View Saved Report
</button>

</div>
</div>

);
}