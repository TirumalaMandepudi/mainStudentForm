import React, { useState } from "react";
import axios from "axios";

function Step4({ nextStep }) {

const [plan,setPlan] = useState("");
const [abroad,setAbroad] = useState("");
const [country,setCountry] = useState("");
const [career,setCareer] = useState("");

const [errors,setErrors] = useState({});

const handleNext = async () => {

let newErrors = {};

if(plan === ""){
newErrors.plan = "**Please select your plan after graduation**";
}

if(abroad === ""){
newErrors.abroad = "**Please select an option**";
}

if(abroad === "Yes" && country === ""){
newErrors.country = "**Please select preferred country**";
}

if(career === ""){
newErrors.career = "**Please select career goal**";
}

setErrors(newErrors);

if(Object.keys(newErrors).length !== 0){
return;
}

const studentId = localStorage.getItem("student_id");

try{

await axios.post("http://127.0.0.1:8000/api/future-plan/",{

student: studentId,
plan_after_graduation: plan,
abroad_interest: abroad,
preferred_country: country,
career_goal: career

});

// alert("Future Plan Saved Successfully");

nextStep();

}catch(error){

console.error(error.response?.data);
alert("Error saving data");

}

};

return(

<div className="flex justify-center bg-slate-300 mt-6 px-4">

<div className="bg-white w-full max-w-3xl p-10 rounded-xl shadow-lg">

{/* Header */}

<div className="flex items-center mb-8">

<div className="w-11 h-11 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
4
</div>

<h2 className="text-xl font-semibold text-slate-800">
Future Plans
</h2>

</div>


{/* Form Grid */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">


{/* Plan After Graduation */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Plan After Graduation <span className="text-red-500">*</span>
</label>

<select
value={plan}
onChange={(e)=>{
setPlan(e.target.value);
setErrors({...errors,plan:""});
}}
className="w-full p-4 rounded-xl border border-gray-300 focus:border-blue-500 outline-none"
>

<option value="">Select Plan After Graduation</option>
<option>Higher Studies in India</option>
<option>Job in India</option>
<option>Job Abroad</option>
<option>Start a Business</option>
<option>Competitive Exams</option>
<option>Not Decided</option>

</select>

{errors.plan && (
<p className="text-red-500 text-sm mt-1">{errors.plan}</p>
)}

</div>


{/* Interested Abroad */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Interested in Going Abroad? <span className="text-red-500">*</span>
</label>

<div className="flex items-center gap-6 mt-2">

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="abroad"
value="Yes"
checked={abroad === "Yes"}
onChange={(e)=>{
setAbroad(e.target.value);
setErrors({...errors,abroad:""});
}}
/>
Yes
</label>

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="abroad"
value="No"
checked={abroad === "No"}
onChange={(e)=>{
setAbroad(e.target.value);
setCountry("");
setErrors({...errors,abroad:"",country:""});
}}
/>
No
</label>

<label className="flex items-center gap-2 cursor-pointer">
<input
type="radio"
name="abroad"
value="Maybe"
checked={abroad === "Maybe"}
onChange={(e)=>{
setAbroad(e.target.value);
setErrors({...errors,abroad:""});
}}
/>
Maybe
</label>

</div>

{errors.abroad && (
<p className="text-red-500 text-sm mt-1">{errors.abroad}</p>
)}

</div>


{/* Preferred Country */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Preferred Country (If Abroad)
{abroad === "Yes" && <span className="text-red-500"> *</span>}
</label>

<select
value={country}
disabled={abroad !== "Yes"}
onChange={(e)=>{
setCountry(e.target.value);
setErrors({...errors,country:""});
}}
className="w-full p-4 rounded-xl border border-gray-300 focus:border-blue-500 outline-none disabled:bg-gray-100"
>

<option value="">Select Preferred Country</option>
<option>USA</option>
<option>Canada</option>
<option>UK</option>
<option>Australia</option>
<option>Germany</option>
<option>Other</option>

</select>

{errors.country && (
<p className="text-red-500 text-sm mt-1">{errors.country}</p>
)}

</div>


{/* Career Goal */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Career Goal Type <span className="text-red-500">*</span>
</label>

<select
value={career}
onChange={(e)=>{
setCareer(e.target.value);
setErrors({...errors,career:""});
}}
className="w-full p-4 rounded-xl border border-gray-300 focus:border-blue-500 outline-none"
>

<option value="">Select Career Goal Type</option>
<option>Technical Career</option>
<option>Management Career</option>
<option>Research Career</option>
<option>Government Sector</option>
<option>Business/Startup</option>
<option>Undecided</option>

</select>

{errors.career && (
<p className="text-red-500 text-sm mt-1">{errors.career}</p>
)}

</div>

</div>


{/* Button */}

<div className="mt-10 flex justify-end">

<button
onClick={handleNext}
className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-600"
>
Next
</button>

</div>

</div>

</div>

);

}

export default Step4;