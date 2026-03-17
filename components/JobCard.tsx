"use client"

import React from "react"
import Image from "next/image"
import { useFilterStore } from "@/store/filterStore"
import type { Job } from "@/data/jobs"

export default function JobCard({ job }: { job: Job }) {
  const { filters, addFilter } = useFilterStore()

  const allTags = [job.role, job.level, ...job.languages, ...job.tools]

  return (
    <article className={`job-card ${job.featured ? "featured" : ""}`}>

      <Image
        className="company-logo"
        src={job.logo}
        alt={`${job.company} logo`}
        width={88}
        height={88}
      />

      <div className="card-body">
        <div className="card-top">
          <span className="company-name">{job.company}</span>
          {job.new && <span className="badge badge-new">New!</span>}
          {job.featured && <span className="badge badge-featured">Featured</span>}
        </div>

        <span className="position">{job.position}</span>

        <div className="card-meta">
          <span>{job.postedAt}</span>
          <div className="meta-dot" />
          <span>{job.contract}</span>
          <div className="meta-dot" />
          <span>{job.location}</span>
        </div>
      </div>

      <div className="divider" />

      <div className="tags">
        {allTags.map((tag) => {
          const active = filters.includes(tag)
          return (
            <button
              key={tag}
              className={`tag ${active ? "active-tag" : ""}`}
              onClick={() => { if (!active) addFilter(tag) }}
              aria-label={`Filter by ${tag}`}
            >
              {tag}
            </button>
          )
        })}
      </div>
    </article>
  )
}
