
import React, { useState, useEffect } from 'react'

const GithubUser = () => {

  const [user, setUser] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {

    const ApiCall = async () => {
      const response = await fetch('https://api.github.com/users')
      const data = await response.json()
      setUser(data)
    }

    ApiCall()

  }, [])

  // Search Functionality
  const filteredUsers = user.filter((elem) =>
    elem.login.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center mb-8">
        Github Users
      </h1>

      {/* Search Input */}
      <div className="max-w-md mx-auto mb-10">

        <input
          type="text"
          placeholder="Search Github Username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* User Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {filteredUsers.length > 0 ? (

          filteredUsers.map((elem) => (

            <div
              key={elem.id}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:-translate-y-2 transition"
            >

              <img
                src={elem.avatar_url}
                alt={elem.login}
                className="w-28 h-28 rounded-full mx-auto"
              />

              <h2 className="text-xl font-bold mt-4">
                {elem.login}
              </h2>

              <p className="text-gray-500 mt-2">
                ID: {elem.id}
              </p>

              <a
                href={elem.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg mt-4"
              >
                View Profile
              </a>

            </div>

          ))

        ) : (

          <p className="text-center text-red-500 col-span-full">
            No User Found!
          </p>

        )}

      </div>

    </div>
  )
}

export default GithubUser
