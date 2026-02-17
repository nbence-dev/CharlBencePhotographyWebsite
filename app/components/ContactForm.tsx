"use client";
import React, { useState, useRef, useEffect } from "react";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const modalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (status === "success" || status === "error") {
      modalRef.current?.showModal();
    }
  }, [status]);

  const handleSubmit = async (e: React.ChangeEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  const closeModal = () => {
    modalRef.current?.close();
    setStatus("idle");
  };

  return (
    <div className="flex justify-center items-center bg-[url('/background-contact.jpg')] bg-cover bg-center min-h-screen ">
      <form onSubmit={handleSubmit}>
        <fieldset className="fieldset bg-base-100 border-base-300 w-full max-w-md border p-4 gap-10">
          <div>
            <label className="label">Name</label>
            <input
              type="text"
              className="input w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">Email Address</label>
            <input
              type="email"
              className="input w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">Message</label>
            <textarea
              className="textarea w-full"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>

          <div>
            <button
              type="submit"
              className="rounded-md py-4 border border-button-bg hover:border-button-hover hover:bg-button-hover w-full text-button-bg hover:text-white transition"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send"}
            </button>
          </div>
        </fieldset>
      </form>

      <dialog id="response_modal" className="modal" ref={modalRef}>
        <div className="modal-box">
          <h3 className="font-bold text-lg">
            {status === "success" ? "Success!" : "Error"}
          </h3>
          <p className="py-4">
            {status === "success"
              ? "Your message has been sent successfully!"
              : "Failed to send your message. Please try again."}
          </p>
          <div className="modal-action">
            <form method="dialog">
              <button className="btn" onClick={closeModal}>
                Close
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ContactForm;
