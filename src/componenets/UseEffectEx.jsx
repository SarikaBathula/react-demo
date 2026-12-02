import { useEffect, useState } from 'react'

function TimerExample() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((currentSeconds) => currentSeconds + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return <p>Seconds: {seconds}</p>
}

function UseEffectEx() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `Count: ${count}`

    return () => {
      document.title = 'React Application'
    }
  }, [count])

  return (
    <main>
      <h1>useEffect Hook</h1>
      <p>
        useEffect synchronizes a component with external systems such as the
        document title, timers, subscriptions, and APIs.
      </p>

      <h2>Effect with state</h2>
      <p>Count: {count}</p>
      <button
        type="button"
        onClick={() => setCount((currentCount) => currentCount + 1)}
      >
        Increment
      </button>
      <p>The document title updates whenever the count changes.</p>

      <h2>Effect cleanup with a timer</h2>
      <TimerExample />
      <p>The timer interval is cleared when this component unmounts.</p>

      <p>
        In development, Strict Mode may run an extra setup and cleanup cycle
        to help find effect bugs.
      </p>
    </main>
  )
}

export default UseEffectEx
