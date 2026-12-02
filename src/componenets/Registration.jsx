import { useState } from 'react'

function Registration() {
  const [name, setName] = useState('')
  const [salary, setSalary] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    window.alert(`Name: ${name}, Salary: ${salary}`)
  }

  return (
    <main>
      <h1>Employee Registration</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="employee-name">Employee name</label>
        <input
          id="employee-name"
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="employee-salary">Employee salary</label>
        <input
          id="employee-salary"
          type="number"
          placeholder="Enter Salary"
          value={salary}
          onChange={(event) => setSalary(event.target.value)}
          required
          min="0"
        />

        <button type="submit">Register</button>
      </form>

      <h2>Live state values</h2>
      <p>Name: {name || '—'}</p>
      <p>Salary: {salary || '—'}</p>
    </main>
  )
}

export default Registration
