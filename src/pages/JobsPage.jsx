import { useEffect, useState } from "react";
import Select from "react-select";
import ReactSlider from "react-slider";
import data from "../data/mock-data.json";
import JobCard from "../components/JobCard";
import "../index.css";

const PAGE_SIZE = 10;

export default function JobsPage() {
  const [bookmarked, setBookmarked] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [jobType, setJobType] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [search, setSearch] = useState("");
  const [salarySort, setSalarySort] = useState("");
  const [page, setPage] = useState(1);

  const salaries = data.jobs.map((j) => j.salary);
  const minSalary = Math.min(...salaries);
  const maxSalary = Math.max(...salaries);
  const [salaryRange, setSalaryRange] = useState([minSalary, maxSalary]);

 
  useEffect(() => {
    const stored = localStorage.getItem("bookmarkedJobs");
    if (stored) {
      setBookmarked(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bookmarkedJobs", JSON.stringify(bookmarked));
  }, [bookmarked]);

  
  useEffect(() => {
    setPage(1);
  }, [jobType, selectedSkills, salaryRange, search, salarySort]);

  const toggleBookmark = (id) => {
    setBookmarked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setJobType("");
    setSelectedSkills([]);
    setSearch("");
    setSalarySort("");
    setSalaryRange([minSalary, maxSalary]);
    setPage(1);
  };

 
  const skillOptions = Array.from(
    new Set(data.jobs.flatMap((job) => job.skills))
  ).map((skill) => ({ value: skill, label: skill }));

  
  let filteredJobs = data.jobs
    .filter((job) => {
      if (!search) return true;

      const company = data.companies.find(
        (c) => c.id === job.companyId
      );

      const q = search.toLowerCase();

      return (
        job.title.toLowerCase().includes(q) ||
        company?.name.toLowerCase().includes(q)
      );
    })
    .filter((job) => (jobType ? job.jobType === jobType : true))
    .filter((job) =>
      selectedSkills.length === 0
        ? true
        : selectedSkills.every((s) => job.skills.includes(s.value))
    )
    .filter(
      (job) =>
        job.salary >= salaryRange[0] &&
        job.salary <= salaryRange[1]
    );

  
  if (salarySort === "desc") {
    filteredJobs = [...filteredJobs].sort((a, b) => b.salary - a.salary);
  }

  if (salarySort === "asc") {
    filteredJobs = [...filteredJobs].sort((a, b) => a.salary - b.salary);
  }

  
  const startIndex = (page - 1) * PAGE_SIZE;
  const paginatedJobs = filteredJobs.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  return (
    <div className="page-container">
      <h1>Job Board</h1>

      
      <div className="search-row">
        <input
          data-testid="search-input"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div className="actions-row">
        <button
          data-testid="grid-view-btn"
          onClick={() => setViewMode("grid")}
        >
          Grid View
        </button>

        <button
          data-testid="list-view-btn"
          onClick={() => setViewMode("list")}
        >
          List View
        </button>

        <select
          data-testid="sort-salary-desc"
          value={salarySort}
          onChange={(e) => setSalarySort(e.target.value)}
          className="sort-dropdown"
        >
          <option value="">Sort by Salary</option>
          <option value="desc">Salary: High → Low</option>
          <option value="asc">Salary: Low → High</option>
        </select>

        <button
          data-testid="clear-filters-btn"
          onClick={clearFilters}
        >
          Clear All Filters
        </button>
      </div>

      
      <div className="filters-wrapper">
        <div className="filters-panel">
          
          <div className="filter-block">
            <h4>Job Type</h4>
            <label>
              <input
                type="radio"
                data-testid="filter-job-type-remote"
                checked={jobType === "Remote"}
                onChange={() => setJobType("Remote")}
              />{" "}
              Remote
            </label>

            <label>
              <input
                type="radio"
                data-testid="filter-job-type-hybrid"
                checked={jobType === "Hybrid"}
                onChange={() => setJobType("Hybrid")}
              />{" "}
              Hybrid
            </label>
          </div>

      
          <div className="filter-block">
            <h4>Skills</h4>
            <div data-testid="filter-skills">
              <Select
                isMulti
                options={skillOptions}
                value={selectedSkills}
                onChange={(v) => setSelectedSkills(v || [])}
                placeholder="Select skills..."
                menuPortalTarget={document.body}
                styles={{
                  menuPortal: (base) => ({
                    ...base,
                    zIndex: 9999
                  })
                }}
              />
            </div>
          </div>

          
          <div className="filter-block full-width">
            <h4>Salary Range</h4>

            <div className="salary-range-wrapper">
              <ReactSlider
                data-testid="filter-salary-slider"
                className="horizontal-slider"
                thumbClassName="slider-thumb"
                trackClassName="slider-track"
                value={salaryRange}
                min={minSalary}
                max={maxSalary}
                onChange={setSalaryRange}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "8px",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#374151"
                }}
              >
                <span>₹{salaryRange[0].toLocaleString()}</span>
                <span>₹{salaryRange[1].toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div
        data-testid="job-list-container"
        data-view-mode={viewMode}
      >
        {paginatedJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isBookmarked={bookmarked.includes(job.id)}
            onToggleBookmark={toggleBookmark}
          />
        ))}
      </div>


      <div data-testid="pagination-controls">
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <button
          data-testid="pagination-next"
          onClick={() => setPage((p) => p + 1)}
          disabled={page * PAGE_SIZE >= filteredJobs.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}
