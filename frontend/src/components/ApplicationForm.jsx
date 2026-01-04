import { useState, useRef } from "react";

import SubmissionStatus from "./SubmissionStatus";

const initialState = {
  name: "",
  roll: "",
  email: "",
  phone: "",
  whatsApp: "",
  domain: "",
  resumeUrl: "",
  portfolio: "",
  linkedIn: "",
  github: "",
  otherLinks: "",
  pastExperience: "",
  otherSocieties: "",
  howDidYouHear: "",
  referral: "",
};

export default function ApplicationForm() {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const emailRef = useRef(null);
  const domainRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Please enter your name";
    if (!formData.roll.trim()) errs.roll = "Please enter your roll number";
    if (!formData.email.includes("@"))
      errs.email = "Please enter a valid email";
    if (!formData.domain) errs.domain = "Please select a domain";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (validationErrors.name) {
      nameRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      nameRef.current.focus();
      return;
    }
    if (validationErrors.roll) {
      rollRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      rollRef.current.focus();
      return;
    }
    if (validationErrors.email) {
      emailRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      emailRef.current.focus();
      return;
    }
    if (validationErrors.domain) {
      domainRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      domainRef.current.focus();
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setStatusMessage("Application submitted successfully!");
      setFormData(initialState);
      setErrors({});
    } catch (err) {
      setStatus("error");
      setStatusMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (status) {
    return (
      <SubmissionStatus
        status={status}
        message={statusMessage}
        onClick={() => setStatus(null)}
      />
    );
  }

  return (
    <>
      <div className="form_container">
        <form onSubmit={handleSubmit}>
          <div className="input_grid">
            <div className="input_container">
              <label htmlFor="name">
                Name <span className="required">*</span>
                {errors.name && <span className="error">{errors.name}</span>}
              </label>
              <input
                ref={nameRef}
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="input_container">
              <label htmlFor="roll">
                Roll Number <span className="required">*</span>
                {errors.roll && <span className="error">{errors.roll}</span>}
              </label>
              <input
                ref={rollRef}
                name="roll"
                placeholder="Your roll number"
                value={formData.roll}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="input_container">
            <label htmlFor="email">
              Email <span className="required">*</span>
              {errors.email && <span className="error">{errors.email}</span>}
            </label>
            <input
              ref={emailRef}
              name="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="input_grid">
            <div className="input_container">
              <label htmlFor="phone">Phone</label>
              <input
                name="phone"
                placeholder="10-digit phone number"
                value={formData.phone}
                onChange={handleChange}
              />
              <small>e.g., 9876543210</small>
            </div>
            <div className="input_container">
              <label htmlFor="whatsApp">WhatsApp</label>
              <input
                name="whatsApp"
                placeholder="10-digit Whatsapp number"
                value={formData.whatsApp}
                onChange={handleChange}
              />
              <small>e.g., 9876543210</small>
            </div>
          </div>
          <div className="input_container">
            <label htmlFor="domain">
              Domain <span className="required">*</span>
              {errors.domain && <span className="error">{errors.domain}</span>}
            </label>
            <select
              ref={domainRef}
              name="domain"
              value={formData.domain}
              onChange={handleChange}
              className={!formData.domain ? "select_default" : ""}
            >
              <option value="" className="select_default">
                Select your domain
              </option>
              <option value="Social Media Manager">Social Media Manager</option>
              <option value="Photographer">Photographer</option>
              <option value="Video Editor">Video Editor</option>
              <option value="Graphic Designer">Graphic Designer</option>
              <option value="Marketing Team Member">
                Marketing Team Member
              </option>
              <option value="Web Manager">Web Manager</option>
            </select>
          </div>
          <div className="input_container">
            <label htmlFor="resumeUrl">Resume URL</label>
            <input
              name="resumeUrl"
              placeholder="https://drive.google.com/..."
              value={formData.resumeUrl}
              onChange={handleChange}
            />
            <small>Link to your resume (Google Drive, etc.)</small>
          </div>
          <div className="input_container">
            <label htmlFor="portfolio">Portfolio</label>
            <input
              name="portfolio"
              placeholder="https://yourportfolio.com"
              value={formData.portfolio}
              onChange={handleChange}
            />
          </div>
          <div className="input_container">
            <label htmlFor="linkedIn">LinkedIn</label>
            <input
              name="linkedIn"
              placeholder="https://linkedin.com/in/..."
              value={formData.linkedIn}
              onChange={handleChange}
            />
          </div>
          <div className="input_container">
            <label htmlFor="github">GitHub</label>
            <input
              name="github"
              placeholder="https://github.com/..."
              value={formData.github}
              onChange={handleChange}
            />
          </div>
          <div className="input_container">
            <label htmlFor="otherLinks">Other Links</label>
            <input
              name="otherLinks"
              placeholder="Comma-separated links"
              value={formData.otherLinks}
              onChange={handleChange}
            />
            <small>Any additional links (portfolio, projects, etc.)</small>
          </div>
          <div className="input_container">
            <label htmlFor="pastExperience">Past Experience</label>
            <textarea
              name="pastExperience"
              placeholder="Tell us about your past experience..."
              value={formData.pastExperience}
              onChange={handleChange}
            />
          </div>
          <div className="input_container">
            <label htmlFor="otherSocieties">Other Societies</label>
            <input
              name="otherSocieties"
              placeholder="List other organizations you're part of"
              value={formData.otherSocieties}
              onChange={handleChange}
            />
          </div>
          <div className="input_container">
            <label htmlFor="howDidYouHear">How did you hear about us?</label>
            <select
              name="howDidYouHear"
              value={formData.howDidYouHear}
              onChange={handleChange}
              className={!formData.domain ? "select_default" : ""}
            >
              <option value="">Select option</option>
              <option value="Instagram">Instagram</option>
              <option value="Email">Email</option>
              <option value="Friend">Friend</option>
              <option value="Senior">Senior</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div className="input_container">
            <label htmlFor="referral">Referral</label>
            <input
              name="referral"
              placeholder="Who referred you? (Their Roll-Number)"
              value={formData.referral}
              onChange={handleChange}
            />
          </div>

          <button className="form_button" type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
      <div className="form_foot">
        * Required fields. We'll review your application and get back to you
        soon!
      </div>
    </>
  );
}
