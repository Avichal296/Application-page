import { useParams } from "react-router-dom";
import { useState } from "react";
import { orgApplications, eventApplications } from "../data/Mock";

export default function ApplicationDetail() {
  const { id } = useParams();
  const allApplications = [...orgApplications, ...eventApplications];

  const application = allApplications.find(app => app.id === id);

  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [status, setStatus] = useState(application?.status || "");

  if (!application) {
    return <p className="p-6 text-red-500">Application not found</p>;
  }

  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    setComments([...comments, newComment]);
    setNewComment("");
  };

  const handleStatusChange = newStatus => {
    setStatus(newStatus);
    alert(`Application ${newStatus}!`);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Application Details</h1>

      {/* Application Info */}
      <div className="bg-gray-100 p-4 rounded-lg shadow-md">
        <p><strong>Application ID:</strong> {application.id}</p>
        <p><strong>Name :</strong> {application.name}</p>
        <p><strong>Type :</strong> {application.type}</p>
        <p><strong>Status :</strong> {status}</p>
        <p><strong>Submitted At :</strong> {application.submittedAt}</p>
      </div>

      {/* Approve / Reject Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => handleStatusChange("Approved")}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Approve
        </button>
        <button
          onClick={() => handleStatusChange("Rejected")}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Reject
        </button>
      </div>

      {/* Comments Section */}
      <div className="bg-gray-50 p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Comments</h2>
        <ul className="mb-2 list-disc pl-5">
          {comments.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
        <textarea
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="border rounded w-full p-2"
        />
        <button
          onClick={handleAddComment}
          className="mt-2 bg-blue-500 text-white px-4 py-1 rounded"
        >
          Add Comment
        </button>
      </div>

      {/* File Upload / Download Mock */}
      <div className="bg-gray-50 p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Files</h2>
        <input type="file" onChange={e => alert(`File uploaded: ${e.target.files[0].name}`)} />
        <button
          className="mt-2 block bg-purple-500 text-white px-4 py-1 rounded"
          onClick={() => alert("Downloading file...")}
        >
          Download Sample File
        </button>
      </div>
    </div>
  );
}
