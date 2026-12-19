import { useState } from 'react'
import useFetch from '../hooks/useFetch'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'
const BROKEN_URL = 'https://jsonplaceholder.typicode.com/invalid-endpoint-test'
const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=4'

function UsersDirectory({ url, onResetUrl }) {
  const { data: users, loading, error, refetch } = useFetch(url)

  return (
    <div className="border-t-2 border-forest pt-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Component 1 · UsersDirectory
          </p>
          <h4 className="mt-1 font-serif text-xl font-bold text-forest">
            Team Directory
          </h4>
        </div>
        <button
          type="button"
          onClick={refetch}
          className="cursor-pointer rounded-sm border border-forest px-3 py-1.5 text-xs font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
        >
          Reload Data
        </button>
      </div>

      {loading && (
        <div className="mt-5 border border-beige bg-sand/70 px-4 py-8 text-center">
          <p className="font-mono text-sm text-forest">Loading users from API...</p>
        </div>
      )}

      {error && (
        <div className="mt-5 border border-terracotta/50 bg-[#F7ECE7] p-5">
          <p className="text-sm font-semibold text-terracotta">
            Error loading data
          </p>
          <p className="mt-1 text-sm text-charcoal">{error}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={refetch}
              className="cursor-pointer rounded-sm bg-terracotta px-4 py-1.5 text-xs font-medium text-cream transition-colors hover:bg-forest"
            >
              Retry
            </button>
            {url === BROKEN_URL && (
              <button
                type="button"
                onClick={onResetUrl}
                className="cursor-pointer rounded-sm border border-forest px-4 py-1.5 text-xs font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                Use Valid URL
              </button>
            )}
          </div>
        </div>
      )}

      {!loading && !error && users && (
        <div className="mt-5 overflow-x-auto border border-beige bg-cream">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-beige bg-sand text-xs uppercase tracking-wider text-forest">
              <tr>
                <th className="px-4 py-2.5 font-semibold">#</th>
                <th className="px-4 py-2.5 font-semibold">Name</th>
                <th className="px-4 py-2.5 font-semibold">Email</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige/70">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-sand/40">
                  <td className="px-4 py-2.5 font-mono text-xs text-charcoal/70">
                    {user.id}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-forest">
                    {user.name}
                  </td>
                  <td className="px-4 py-2.5 text-charcoal/85">{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function RecentPostsPreview() {
  const { data: posts, loading, error, refetch } = useFetch(POSTS_URL)

  return (
    <div className="border-t-2 border-terracotta pt-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Component 2 · RecentPostsPreview (Reuses Same Hook)
          </p>
          <h4 className="mt-1 font-serif text-xl font-bold text-forest">
            Latest Posts
          </h4>
        </div>
        <button
          type="button"
          onClick={refetch}
          className="cursor-pointer rounded-sm border border-beige px-3 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-forest hover:text-forest"
        >
          Refresh
        </button>
      </div>

      {loading && (
        <p className="mt-5 font-mono text-sm text-forest/80">Loading posts...</p>
      )}

      {error && (
        <div className="mt-5 border border-terracotta/50 bg-[#F7ECE7] p-4">
          <p className="text-sm text-charcoal">{error}</p>
          <button
            type="button"
            onClick={refetch}
            className="mt-3 cursor-pointer rounded-sm bg-terracotta px-3 py-1.5 text-xs font-medium text-cream"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && posts && (
        <ul className="mt-5 divide-y divide-beige border border-beige bg-cream">
          {posts.map((post) => (
            <li key={post.id} className="px-4 py-3">
              <p className="text-sm font-semibold capitalize text-forest">
                {post.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-charcoal/80">
                {post.body}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function FetchUsers() {
  const [url, setUrl] = useState(USERS_URL)

  return (
    <div className="space-y-8 border border-beige bg-sand/40 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-beige pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            Live Demo · Project 1
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-forest">
            Custom useFetch() Hook
          </h3>
          <p className="mt-1 text-sm text-charcoal/85">
            Both panels below call the exact same{' '}
            <code className="rounded bg-beige/70 px-1.5 py-0.5 text-xs">useFetch(url)</code>{' '}
            hook with different API endpoints.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setUrl(url === USERS_URL ? BROKEN_URL : USERS_URL)}
          className="cursor-pointer rounded-sm border border-terracotta px-3.5 py-2 text-xs font-medium text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
        >
          {url === USERS_URL ? 'Simulate API Error' : 'Switch Back to Users API'}
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UsersDirectory url={url} onResetUrl={() => setUrl(USERS_URL)} />
        </div>
        <div>
          <RecentPostsPreview />
        </div>
      </div>
    </div>
  )
}

export default FetchUsers
