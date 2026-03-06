import React, { useState } from "react";

function PersonalInfo({ nextStep }) {

const [fullName,setFullName] = useState("");
const [fatherName,setFatherName] = useState("");
const [email,setEmail] = useState("");
const [mobile,setMobile] = useState("");

const [fullNameError,setFullNameError] = useState("");
const [fatherNameError,setFatherNameError] = useState("");
const [emailError,setEmailError] = useState("");
const [mobileError,setMobileError] = useState("");

const handleNext = () => {

let valid = true;

// Full Name Validation
if(fullName === ""){
setFullNameError("Full name is required");
valid = false;
}
else if(!/^[A-Za-z\s]+$/.test(fullName)){
setFullNameError("Only letters allowed");
valid = false;
}
else{
setFullNameError("");
}

// Father Name Validation
if(fatherName === ""){
setFatherNameError("Father name is required");
valid = false;
}
else if(!/^[A-Za-z\s]+$/.test(fatherName)){
setFatherNameError("Only letters allowed");
valid = false;
}
else{
setFatherNameError("");
}

// Email Validation
if(email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
setEmailError("Enter valid email");
valid = false;
}else{
setEmailError("");
}

// Mobile Validation
if(mobile === ""){
setMobileError("Mobile number required");
valid = false;
}
else if(!/^[6-9][0-9]{9}$/.test(mobile)){
setMobileError("Mobile must start with 6-9 and be 10 digits");
valid = false;
}
else{
setMobileError("");
}

// If validation passes
if(valid){

fetch("http://127.0.0.1:8000/api/students/",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

full_name: fullName,
father_name: fatherName,
email: email,
mobile: mobile

})

})

.then((response)=>{
if(!response.ok){
throw new Error("Server error");
}
return response.json();
})

.then((data)=>{

console.log("Saved:",data);

// Save student ID
localStorage.setItem("student_id", data.student_id);

// Go to Step 2
nextStep();

})

.catch((error)=>{
console.error("Error:",error);
alert("Error saving student data. Check backend.");
});

}

};

return (

<div className="flex justify-center bg-slate-300 mt-6 px-4">

<div className="bg-white w-full max-w-3xl p-10 rounded-xl shadow-lg">

{/* Header */}

<div className="flex items-center mb-8">

<div className="w-11 h-11 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
1
</div>

<h2 className="text-xl font-semibold text-slate-800">
Personal Information
</h2>

</div>


{/* Form Grid */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">


{/* Full Name */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Full Name <span className="text-red-500">*</span>
</label>

<input
type="text"
placeholder="Enter your full name"
value={fullName}
onChange={(e)=>{
const value = e.target.value.replace(/[^A-Za-z\s]/g,"");
setFullName(value);
}}
className="w-full p-4 rounded-xl border border-gray-300 focus:border-blue-500 outline-none"
/>

{fullNameError && (
<p className="text-red-500 text-sm mt-1">{fullNameError}</p>
)}

</div>


{/* Father Name */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Father's Name <span className="text-red-500">*</span>
</label>

<input
type="text"
placeholder="Enter father's name"
value={fatherName}
onChange={(e)=>{
const value = e.target.value.replace(/[^A-Za-z\s]/g,"");
setFatherName(value);
}}
className="w-full p-4 rounded-xl border border-gray-300 focus:border-blue-500 outline-none"
/>

{fatherNameError && (
<p className="text-red-500 text-sm mt-1">{fatherNameError}</p>
)}

</div>


{/* Email */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Email ID
</label>

<input
type="email"
placeholder="example@email.com"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full p-4 rounded-xl border border-gray-300 focus:border-blue-500 outline-none"
/>

{emailError && (
<p className="text-red-500 text-sm mt-1">{emailError}</p>
)}

</div>


{/* Mobile */}

<div>

<label className="block mb-2 font-medium text-slate-700">
Mobile Number <span className="text-red-500">*</span>
</label>

<input
type="text"
placeholder="Enter 10-digit mobile number"
value={mobile}
maxLength="10"
onChange={(e)=>{
const value = e.target.value.replace(/[^0-9]/g,"");
setMobile(value);
}}
className="w-full p-4 rounded-xl border border-gray-300 focus:border-blue-500 outline-none"
/>

{mobileError && (
<p className="text-red-500 text-sm mt-1">{mobileError}</p>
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

export default PersonalInfo;