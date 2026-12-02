function EventHandling() {
  const handleClick = () => {
    window.alert('Welcome to React')
  }

  const showEmployee = (name) => {
    window.alert(`Employee Name: ${name}`)
  }

  return (
    <main>
      <h1>Event Handling</h1>
      <h2>Handle a click</h2>
      <button type="button" onClick={handleClick}>
        Click Me
      </button>

      <h2>Pass a value to an event handler</h2>
      <button type="button" onClick={() => showEmployee('Rahul')}>
        Show Employee
      </button>
    </main>
  )
}

export default EventHandling
