import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'

const SAMPLE = [
  {
    id: 1001,
    name: 'S. Kumar',
    email: 'skumar@example.com',
    phone: '+919876543210',
    address: 'Sector 5, New Town',
    type: 'Waste',
    title: 'Garbage piling near market',
    description: 'Large heap of uncollected garbage for last 10 days near the weekly market. Attracts stray animals and smell.',
    fileName: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 1002,
    name: 'R. Singh',
    email: 'rsingh@example.com',
    phone: '+919812345678',
    address: 'Block B, Riverside',
    type: 'Water leakage',
    title: 'Water pipeline leakage on main road',
    description: 'Water leaking continuously from a broken pipe causing road damage and water waste.',
    fileName: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 1003,
    name: 'A. Verma',
    email: 'averma@example.com',
    phone: '+919900112233',
    address: 'Near City Park',
    type: 'Road broken',
    title: 'Potholes across the lane',
    description: 'Multiple potholes making the road dangerous for two-wheelers.',
    fileName: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 1004,
    name: 'P. Das',
    email: 'pdas@example.com',
    phone: '+919811223344',
    address: 'Old Town',
    type: 'Electric wires',
    title: 'Hanging live wires near school',
    description: 'Exposed and hanging electric wires near the primary school gate, serious hazard for children.',
    fileName: null,
    createdAt: new Date().toISOString(),
  },
]

function OfficialPage() {
  const [submissions, setSubmissions] = useState([])
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const raw = JSON.parse(localStorage.getItem('submissions') || 'null')
    if (!raw) {
      // seed sample data
      localStorage.setItem('submissions', JSON.stringify(SAMPLE))
      setSubmissions(SAMPLE)
    } else {
      setSubmissions(raw)
    }
  }, [])

  function filtered() {
    if (filter === 'All') return submissions
    return submissions.filter(s => s.type === filter)
  }

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Officials: Submitted Problems</h2>

        <div className="mb-4 flex items-center space-x-3">
          <label className="text-sm">Filter by type:</label>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="p-2 border rounded">
            <option>All</option>
            <option>Waste</option>
            <option>Water leakage</option>
            <option>Road broken</option>
            <option>Electric wires</option>
          </select>
        </div>

        {filtered().length === 0 ? (
          <p className="text-gray-600">No submissions found.</p>
        ) : (
          <div className="space-y-4">
            {filtered().map(s => (
              <div key={s.id} className="border rounded p-4 bg-white shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{s.title} <span className="text-sm text-gray-500">[{s.type}]</span></h3>
                    <p className="text-sm text-gray-600">Address: {s.address} • Submitted by {s.name} • {new Date(s.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="text-right text-sm">
                    <p>{s.phone}</p>
                    <p>{s.email}</p>
                  </div>
                </div>
                <p className="mt-3 text-gray-800">{s.description}</p>
                {s.fileName && <p className="mt-2 text-sm text-gray-600">Attachment: {s.fileName}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default OfficialPage