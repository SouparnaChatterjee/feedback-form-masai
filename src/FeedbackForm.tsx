import React, { useState } from "react";

type FeedbackData = {
  name: string;
  email: string;
  rating: number;
  feedback: string;
};

const FeedbackForm: React.FC = () => {
  const [formData, setFormData] = useState<FeedbackData>({
    name: "",
    email: "",
    rating: 0,
    feedback: "",
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  // handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === "rating" ? Number(value) : value });
  };

  // validate before submit
  const validateForm = (): boolean => {
    return (
      formData.name.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.rating > 0 &&
      formData.feedback.trim() !== ""
    );
  };

  // handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill out all fields.");
      return;
    }

    setSubmitted(true);
    // Clear form after submission
    setFormData({ name: "", email: "", rating: 0, feedback: "" });
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto" }}>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <h2>Customer Feedback</h2>

          <label>
            Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <br />

          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <br />

          <label>
            Rating (1–5):
            <input
              type="number"
              name="rating"
              min="1"
              max="5"
              value={formData.rating}
              onChange={handleChange}
            />
          </label>
          <br />

          <label>
            Feedback:
            <textarea
              name="feedback"
              value={formData.feedback}
              onChange={handleChange}
            />
          </label>
          <br />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <h2>Thank you for your feedback!</h2>
          <p>Your response has been recorded.</p>
          <button onClick={() => setSubmitted(false)}>Give More Feedback</button>
        </div>
      )}
    </div>
  );
};

export default FeedbackForm;
