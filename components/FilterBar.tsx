"use client"

import React from "react"
import Image from "next/image"
import { useFilterStore } from "@/store/filterStore"

export default function FilterBar() {
  const { filters, removeFilter, clearFilters } = useFilterStore()

  if (filters.length === 0) {
    return (
      <div className="filterbar-wrap">
        <div className="filterbar">
          <span className="filterbar-empty">Click any tag to filter jobs…</span>
        </div>
      </div>
    )
  }

  return (
    <div className="filterbar-wrap">
      <div className="filterbar">
        <div className="filterbar-chips">
          {filters.map((f) => (
            <div key={f} className="chip">
              <span className="chip-label">{f}</span>
              <button
                className="chip-remove"
                onClick={() => removeFilter(f)}
                aria-label={`Remove ${f}`}
              >
                <Image src="/images/icon-remove.svg" alt="remove" width={14} height={14} />
              </button>
            </div>
          ))}
        </div>
        <button className="clear-btn" onClick={clearFilters}>
          Clear
        </button>
      </div>
    </div>
  )
}
