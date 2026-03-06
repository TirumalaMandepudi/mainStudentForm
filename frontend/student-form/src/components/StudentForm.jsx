

import React, { useState } from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import Step5 from "./Step5";
// import "./StudentForm.css";

function StudentForm() {

const [step,setStep] = useState(1);

const nextStep = () =>{
setStep(step + 1);
}

const prevStep = () =>{
setStep(step - 1);
}

let stepComponent;

switch(step){

case 1:
stepComponent = <Step1 nextStep={nextStep} />;
break;

case 2:
stepComponent = <Step2 nextStep={nextStep} prevStep={prevStep} />;
break;

case 3:
stepComponent = <Step3 nextStep={nextStep} prevStep={prevStep} />;
break;

case 4:
stepComponent = <Step4 nextStep={nextStep} prevStep={prevStep} />;
break;

case 5:
stepComponent = <Step5 prevStep={prevStep} />;
break;

default:
stepComponent = null;

}

return (

<div className="bg-slate-300 min-h-screen">

{/* Heading */}

<div className="text-center pt-10">

<h1 className="text-4xl font-bold text-indigo-600">
Student Details Form
</h1>

<p className="text-gray-700 mt-2">
Please fill in all the required information accurately
</p>

</div>

{/* Step Component */}

{stepComponent}

</div>

);

}

export default StudentForm;