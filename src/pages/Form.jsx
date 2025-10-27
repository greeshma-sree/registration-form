import React, { useState } from 'react'

import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';

function Form() {
  const [userInput, setUserInput] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    address: "",

  })

  console.log(userInput);

  const handleSubmit = () => {
    alert(Object.values(userInput).join("\n"));
  };

  const onRest = () => {
    setUserInput({
      name: "",
      dob: "",
      email: "",
      phone: "",
      address: "",
    })

  }

  return (
    <>
      <Paper elevation={3} sx={{ p: 3, maxWidth: 600, margin: "20px auto" }} >

        <div>
          <h1>Registration Form</h1>
          <div className="row p-3">
            <TextField value={userInput.name} onChange={(e) => setUserInput({ ...userInput, name: e.target.value })} id="name" label="Full Name" variant="standard" />
            <TextField value={userInput.dob} onChange={(e) => setUserInput({ ...userInput, dob: e.target.value })} id="dob" label="Date Of Birth" variant="standard" />
            <TextField value={userInput.email} onChange={(e) => setUserInput({ ...userInput, email: e.target.value })} id="email" label="Email" variant="standard" />
            <TextField value={userInput.phone} onChange={(e) => setUserInput({ ...userInput, phone: e.target.value })} id="phone" label="Contact Number" variant="standard" />
            <TextField value={userInput.address} onChange={(e) => setUserInput({ ...userInput, address: e.target.value })} id="address" label="Address" variant="standard" />
            <Button variant="contained" onClick={handleSubmit} className='m-3'>Submit</Button>
            <Button className='m-3' variant="contained" onClick={onRest}>Reset</Button>
          </div>
        </div>
      </Paper>

    </>
  )
}

export default Form