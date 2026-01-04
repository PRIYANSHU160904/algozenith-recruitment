export default function SubmissionStatus({ status, message, onClick }) {
  if (!status) return null;

  return (
    <div className={"status-box"}>
      <p>{message}</p>
      <button className="form_button" onClick={onClick}>
        {status === "error" ? "Retry" : "Submit Another Response"}
      </button>
    </div>
  );
}
