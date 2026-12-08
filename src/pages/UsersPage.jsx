import { useEffect, useState } from 'react'
import UserCard from '../components/UserCard'
import { getUsers } from '../services/userService'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await getUsers()
        setUsers(data.users)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  return (
    <main className="container py-5">
      <div className="page-heading mb-4">
        <p className="text-primary text-uppercase fw-semibold mb-2">User Directory App</p>
        <h1 className="fw-bold mb-2">Meet the community</h1>
        <p className="text-secondary mb-0">Browse user profiles loaded from the DummyJSON API.</p>
      </div>

      {loading && (
        <div className="text-center py-5" role="status">
          <div className="spinner-border text-primary" aria-hidden="true" />
          <p className="mt-3 mb-0">Loading users...</p>
        </div>
      )}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {!loading && !error && users.length === 0 && (
        <div className="alert alert-info" role="status">No users were found.</div>
      )}

      {!loading && !error && users.length > 0 && (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </main>
  )
}

export default UsersPage
