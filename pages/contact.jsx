import React, { useState, useRef } from 'react';
import Navbar from "./nav.jsx";
import emailjs from '@emailjs/browser';
import { useForm, ValidationError } from '@formspree/react';
const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const form = useRef();
  const [state, handleSubmit] = useForm("mrblarrq");
  if (state.succeeded) {
      return <p>Thanks for joining!</p>;
  }


  return (
    <div className='outer-container'>
      <Navbar />
      <div className='contact-container'>
        <h1>Contact Me</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">
        Name
      </label>
      <input
        id="name"
        type="text" 
        name="name"
      />
      <ValidationError 
        prefix="Name" 
        field="name"
        errors={state.errors}
      />
      
      <label htmlFor="email">
        Email Address
      </label>
      <input
        id="email"
        type="email" 
        name="email"
      />
      <ValidationError 
        prefix="Email" 
        field="email"
        errors={state.errors}
      />
      <label htmlFor="message">
        Message
      </label>
      <textarea
        id="message"
        name="message"
      />
      <ValidationError 
        prefix="Message" 
        field="message"
        errors={state.errors}
      />
      <button type="submit" disabled={state.submitting}>
        Submit
      </button>
    </form>
      </div>
    </div>
  );
};

export default Contact;
