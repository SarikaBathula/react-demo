import { useEffect, useState } from 'react'

function FetchUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users',
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error(`Unable to fetch users (${response.status})`)
        }

        const data = await response.json()
        setUsers(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Unable to fetch users',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchUsers()

    return () => controller.abort()
  }, [])

  return (
    <main>
      <h1>User List</h1>
      <p>
        Fetch lets a React frontend communicate with backend applications and
        REST APIs.
      </p>

      {loading && <p role="status">Loading users...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && users.map((user) => (
        <article key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <hr />
        </article>
      ))}
    </main>
  )
}

export default FetchUsers
