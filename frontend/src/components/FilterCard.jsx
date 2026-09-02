import React from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangolore", "hyderabad", "Pune", "mumbai"]
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "FullStack developer"]
  },
  {
    filterType: "Salary",
    array: ["0-40k", "42-1lakh", "1lakh to 5lakh"]
  }
]

const FilterCard = () => {
  return (
    <div style={{ backgroundColor: '#ffffff', border: '1px solid #e6e9ef', borderRadius: 12, padding: 16, height: '88vh', overflowY: 'auto' }}>
      <h1 style={{ marginTop: 0 }}>Filter Jobs </h1>
      <hr />
      <RadioGroup>
        {
          filterData.map((data, index) => (
            <div key={index} style={{ marginBottom: 12 }}>
              <h3 style={{ margin: '6px 0' }}>{data.filterType}</h3>
              {
                data.array.map((item, idx) => {
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <RadioGroupItem value={item} />
                      <Label>{item}</Label>
                    </div>
                  )
                })
              }
            </div>
          ))
        }
      </RadioGroup>
    </div>
  )
}

export default FilterCard