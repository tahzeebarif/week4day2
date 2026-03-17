import React from "react"
import { jobs } from "@/data/jobs"
import FilterBar from "@/components/FilterBar"
import JobList from "@/components/JobList"

export default function HomePage() {
  return (
    <React.Fragment>
      <header className="header" />
      <main>
        <div className="page">
          <FilterBar />
          <JobList jobs={jobs} />
        </div>
      </main>
    </React.Fragment>
  )
}
