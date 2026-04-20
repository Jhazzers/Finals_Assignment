import { useForm } from "react-hook-form";
import { useState } from "react";

type FormData = {
  sender: string;
  message: string;
};

export default function ContactFormBox() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [showModal, setShowModal] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  const onSubmit = (data: FormData) => {
    setSubmittedData(data);
    setShowModal(true);
    reset();
  };

  return (
    <section className="card">
      <h2>Send a Message</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <input
          type="text"
          placeholder="Sender Name"
          {...register("sender", { required: true })}
        />

        <textarea
          placeholder="Message"
          rows={5}
          {...register("message", { required: true })}
        ></textarea>

        <button type="submit">Submit</button>
      </form>

      {showModal && submittedData && (
        <div className="modal">
          <div className="modal-content">
            <h3>Message Submitted</h3>
            <p><strong>Sender:</strong> {submittedData.sender}</p>
            <p><strong>Message:</strong> {submittedData.message}</p>

            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}