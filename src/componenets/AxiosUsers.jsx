import axios from 'axios'
import { useEffect, useState } from 'react'

function AxiosUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    axios
      .get('https://jsonplaceholder.typicode.com/users', {
        signal: controller.signal,
      })
      .then((response) => {
        setUsers(response.data)
      })
      .catch((requestError) => {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Unable to fetch users',
          )
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <main>
      <h1>User List</h1>
      {loading && <p role="status">Loading users...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && users.map((user) => (
        <h3 key={user.id}>{user.name}</h3>
      ))}
    </main>
  )
}

export default AxiosUsers
