import { useEffect, useState } from "react";
import data from "../data/mock-data.json";
import JobCard from "../components/JobCard";

export default function TrackerPage() {
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  // Load bookmarked job IDs
  useEffect(() => {
    const stored = localStorage.getItem("bookmarkedJobs");
    if (stored) {
      setBookmarkedIds(JSON.parse(stored));
    }
  }, []);

  // Filter only bookmarked jobs
  const bookmarkedJobs = data.jobs.filter((job) =>
    bookmarkedIds.includes(job.id)
  );

  return (
    <div>
      <h1>Application Tracker</h1>

      <div data-testid="job-list-container" data-view-mode="grid">
        {bookmarkedJobs.length === 0 && (
          <p>No bookmarked jobs yet.</p>
        )}

        {bookmarkedJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isBookmarked={true}
            onToggleBookmark={() => {}}
          />
        ))}
      </div>
    </div>
  );
}
