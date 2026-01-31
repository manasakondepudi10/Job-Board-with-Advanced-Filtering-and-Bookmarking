import data from "../data/mock-data.json";

export default function JobCard({ job, isBookmarked, onToggleBookmark }) {
  const companyName = data.companies.find(
    (c) => c.id === job.companyId
  )?.name;

  return (
    <div
      className="job-card"
      data-testid={`job-card-${job.id}`}
    >
      <h3>{job.title}</h3>

      <p className="job-company">
        {companyName}
      </p>

      <p data-testid="job-salary">
        ₹{job.salary.toLocaleString()}
      </p>

      <button
        data-testid={`bookmark-btn-${job.id}`}
        data-bookmarked={isBookmarked ? "true" : "false"}
        onClick={() => onToggleBookmark(job.id)}
      >
        {isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
      </button>
    </div>
  );
}
