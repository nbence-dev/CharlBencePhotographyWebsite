import React from "react";

const ContactForm = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <fieldset className="fieldset bg-base-100 border-base-300 w-full max-w-md border p-4 py-40 gap-10">
        <div>
          <label className="label">Name</label>
          <input type="text" className="input w-full" />
        </div>

        <div>
          <label className="label">Email Address</label>
          <input type="email" className="input w-full" />
        </div>

        <div>
          <label className="label">Message</label>
          <textarea className="textarea w-full"></textarea>
        </div>
      </fieldset>
    </div>
  );
};

export default ContactForm;
