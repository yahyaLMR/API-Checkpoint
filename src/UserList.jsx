import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (mounted) {
          setListOfUser(res.data || [])
        }
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Error fetching users')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  if (loading) return <p className="users-loading">Loading users...</p>
  if (error) return <p className="users-error">{error}</p>

  return (
    <section className="users">
      <h2>Users</h2>
      <ul className="users-list">
        {listOfUser.map((u) => (
          <li key={u.id} className="user-card">
            <div className="user-name">{u.name}</div>
            <div className="user-username">@{u.username}</div>
            <div className="user-email">{u.email}</div>
            <div className="user-company">{u.company?.name}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}
