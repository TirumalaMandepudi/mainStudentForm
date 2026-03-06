import React, { useState } from "react";
import axios from "axios";

function Step2({ nextStep, prevStep }) {

const [collegeCode,setCollegeCode] = useState("");
const [course,setCourse] = useState("");
const [year,setYear] = useState("");
const [studyYear,setStudyYear] = useState("");
const [cgpa,setCgpa] = useState("");

const [errors,setErrors] = useState({});

const handleNext = async () => {

let newErrors = {};

if(collegeCode === ""){
newErrors.collegeCode = "**College code is required**";
}

if(course === ""){
newErrors.course = "**Please select a course**";
}

if(year === ""){
newErrors.year = "**Please select academic year**";
}

if(studyYear === ""){
newErrors.studyYear = "**Please select year of study**";
}

if(cgpa === ""){
newErrors.cgpa = "**Please select CGPA**";
}

setErrors(newErrors);

if(Object.keys(newErrors).length !== 0){
return;
}

const studentId = localStorage.getItem("student_id");

try{

const response = await axios.post(
"http://127.0.0.1:8000/api/academic/",
{
student: studentId,
college_code: collegeCode,
course: course,
academic_year: year,
study_year: studyYear,
cgpa: cgpa
}
);

console.log(response.data);

// alert("Academic Data Saved Successfully");

nextStep();

}catch(error){

console.error(error.response?.data);
alert("Error saving data");

}

};

return (

<div className="flex justify-center bg-slate-300 pt-10 pb-8 px-4">

<div className="bg-white w-full max-w-3xl pt-10 px-6 md:px-10 pb-6 rounded-xl shadow-lg">

{/* Header */}

<div className="flex items-center mb-8">

<div className="w-11 h-11 bg-green-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
2
</div>

<h2 className="text-xl font-semibold text-slate-800">
Academic Information
</h2>

</div>

{/* Form Grid */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-10">

{/* College Code */}

<div>

<label className="block mb-2 font-medium text-slate-700">
College Code <span className="text-red-500">*</span>
</label>

<input
placeholder="Enter college code"
value={collegeCode}
onChange={(e)=>setCollegeCode(e.target.value)}
className="w-full p-3 md:p-4 rounded-xl border border-gray-300 focus:border-blue-500 outline-none"
/>

{errors.collegeCode && (
<p className="text-red-500 text-sm mt-1">{errors.collegeCode}</p>
)}

</div>

{/* Course */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Department / Course <span className="text-red-500">*</span>
</label>

<select
value={course}
onChange={(e)=>setCourse(e.target.value)}
className="block w-full p-3 md:p-4 rounded-xl border border-gray-300 bg-white focus:border-blue-500 outline-none"
>

<option value="">Select Course</option>
<option>B.Tech</option>
<option>B.Sc</option>
<option>B.Com</option>
<option>BBA</option>
<option>BA</option>
<option>M.Tech</option>
<option>M.Sc</option>
<option>MCA</option>
<option>MBA</option>
<option>Other</option>

</select>

{errors.course && (
<p className="text-red-500 text-sm mt-1">{errors.course}</p>
)}

</div>

{/* Academic Year */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Academic Year <span className="text-red-500">*</span>
</label>

<select
value={year}
onChange={(e)=>setYear(e.target.value)}
className="block w-full p-3 md:p-4 rounded-xl border border-gray-300 bg-white focus:border-blue-500 outline-none"
>

<option value="">Select Academic Year</option>
<option>2023-2024</option>
<option>2024-2025</option>
<option>2025-2026</option>

</select>

{errors.year && (
<p className="text-red-500 text-sm mt-1">{errors.year}</p>
)}

</div>

{/* Year of Study */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Year of Study <span className="text-red-500">*</span>
</label>

<select
value={studyYear}
onChange={(e)=>setStudyYear(e.target.value)}
className="block w-full p-3 md:p-4 rounded-xl border border-gray-300 bg-white focus:border-blue-500 outline-none"
>

<option value="">Select Year of Study</option>
<option>1st Year</option>
<option>2nd Year</option>
<option>3rd Year</option>
<option>4th Year</option>
<option>5th Year</option>

</select>

{errors.studyYear && (
<p className="text-red-500 text-sm mt-1">{errors.studyYear}</p>
)}

</div>

{/* CGPA */}

<div className="md:col-span-2">

<label className="block mb-2 font-medium text-slate-700">
Current CGPA / Percentage <span className="text-red-500">*</span>
</label>

<select
value={cgpa}
onChange={(e)=>setCgpa(e.target.value)}
className="block w-full p-3 md:p-4 rounded-xl border border-gray-300 bg-white focus:border-blue-500 outline-none"
>

<option value="">Select CGPA / Percentage Range</option>
<option>Below 60%</option>
<option>60% - 70%</option>
<option>70% - 80%</option>
<option>80% - 90%</option>
<option>Above 90%</option>

</select>

{errors.cgpa && (
<p className="text-red-500 text-sm mt-1">{errors.cgpa}</p>
)}

</div>

</div>

{/* Button */}

<div className="mt-8 flex justify-end">

<button
onClick={handleNext}
className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-600 transition"
>
Next
</button>

</div>

</div>

</div>

);

}

export default Step2;