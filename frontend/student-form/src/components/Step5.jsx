import React, { useState } from "react";
import axios from "axios";

function Step5() {

const [internship,setInternship] = useState("");
const [internshipInterest,setInternshipInterest] = useState("");
const [certification,setCertification] = useState("");

const [errors,setErrors] = useState({});
const [submitted,setSubmitted] = useState(false);

const handleSubmit = async () => {

let newErrors = {};

if(internship === ""){
newErrors.internship = "Please select an option";
}

if(internshipInterest === ""){
newErrors.internshipInterest = "Please select an option";
}

if(certification === ""){
newErrors.certification = "Please select an option";
}

setErrors(newErrors);

if(Object.keys(newErrors).length !== 0){
return;
}

const studentId = localStorage.getItem("student_id");

try{

await axios.post("http://127.0.0.1:8000/api/additional-info/",{

student: studentId,
internship_completed: internship,
internship_interest: internshipInterest,
certification: certification

});

setSubmitted(true);

}catch(error){

console.error(error.response?.data);
alert("Error submitting form");

}

};

return(

<div className="flex justify-center bg-slate-300 mt-6 px-4">

<div className="bg-white w-full max-w-3xl p-10 rounded-xl shadow-lg">

{/* Header */}

<div className="flex items-center mb-8">

<div className="w-11 h-11 bg-teal-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
5
</div>

<h2 className="text-xl font-semibold text-slate-800">
Additional Information
</h2>

</div>

{/* Internship Completed */}

<div className="mb-8">

<label className="block mb-2 font-medium text-slate-700">
Internship Completed? <span className="text-red-500">*</span>
</label>

<div className="flex items-center gap-6">

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="internship"
value="Yes"
checked={internship === "Yes"}
onChange={(e)=>{
setInternship(e.target.value);
setErrors({...errors,internship:""});
}}
/>
Yes
</label>

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="internship"
value="No"
checked={internship === "No"}
onChange={(e)=>{
setInternship(e.target.value);
setErrors({...errors,internship:""});
}}
/>
No
</label>

</div>

{errors.internship && (
<p className="text-red-500 text-sm mt-1">{errors.internship}</p>
)}

</div>

{/* Interested Internship */}

<div className="mb-8">

<label className="block mb-2 font-medium text-slate-700">
Interested in Internship Opportunities? <span className="text-red-500">*</span>
</label>

<div className="flex items-center gap-6">

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="internshipInterest"
value="Yes"
checked={internshipInterest === "Yes"}
onChange={(e)=>{
setInternshipInterest(e.target.value);
setErrors({...errors,internshipInterest:""});
}}
/>
Yes
</label>

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="internshipInterest"
value="No"
checked={internshipInterest === "No"}
onChange={(e)=>{
setInternshipInterest(e.target.value);
setErrors({...errors,internshipInterest:""});
}}
/>
No
</label>

</div>

{errors.internshipInterest && (
<p className="text-red-500 text-sm mt-1">{errors.internshipInterest}</p>
)}

</div>

{/* Certification */}

<div className="mb-8">

<label className="block mb-2 font-medium text-slate-700">
Have Certifications? <span className="text-red-500">*</span>
</label>

<div className="flex items-center gap-6">

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="certification"
value="Yes"
checked={certification === "Yes"}
onChange={(e)=>{
setCertification(e.target.value);
setErrors({...errors,certification:""});
}}
/>
Yes
</label>

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="certification"
value="No"
checked={certification === "No"}
onChange={(e)=>{
setCertification(e.target.value);
setErrors({...errors,certification:""});
}}
/>
No
</label>

</div>

{errors.certification && (
<p className="text-red-500 text-sm mt-1">{errors.certification}</p>
)}

</div>

{/* Submit Button */}

<div className="mt-10 flex justify-end">

<button
onClick={handleSubmit}
className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-600"
>
Submit
</button>

</div>

{/* Success Message */}

{submitted && (

<p className="text-green-600 font-semibold text-center mt-6">
Form Submitted Successfully
</p>

)}

</div>

</div>

)

}

export default Step5;