function UserCard({ user }) {
  return (
    <div className="col">
      <article className="card directory-card user-card h-100">
        <div className="card-body d-flex flex-column align-items-center text-center">
          <img
            src={user.image}
            className="user-avatar mb-3"
            alt={`${user.firstName} ${user.lastName}`}
          />
          <h2 className="card-title h5 mb-1">
            {user.firstName} {user.lastName}
          </h2>
          <p className="text-secondary small mb-3">{user.company.title}</p>
          <div className="user-details mt-auto">
            <p className="mb-1">
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </p>
            <p className="text-secondary small mb-0">{user.phone}</p>
          </div>
        </div>
      </article>
    </div>
  )
}

export default UserCard
