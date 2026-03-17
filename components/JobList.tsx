"use client"

import React from "react"
import { useFilterStore } from "@/store/filterStore"
import JobCard from "./JobCard"
import type { Job } from "@/data/jobs"

export default function JobList({ jobs }: { jobs: Job[] }) {
  const filters = useFilterStore((s) => s.filters)

  const visible =
    filters.length === 0
      ? jobs
      : jobs.filter((job) => {
          const tags = [job.role, job.level, ...job.languages, ...job.tools]
          return filters.every((f) => tags.includes(f))
        })

  if (visible.length === 0) {
    return (
      <div className="no-results">
        <div className="no-results-icon">🔍</div>
        <h3>No jobs match your filters</h3>
        <p>Try removing a filter to see more results.</p>
      </div>
    )
  }

  return (
    <div className="jobs-list">
      {visible.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
