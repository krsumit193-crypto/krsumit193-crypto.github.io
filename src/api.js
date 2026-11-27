const USER = 'krsumit193-crypto'
const BASE = 'https://api.github.com'

async function get(path) {
  let response
  try {
    response = await fetch(`${BASE}${path}`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
  } catch {
    throw new Error('Network request to GitHub failed')
  }
  if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
  return response.json()
}

// Public endpoints only: no token is shipped in the browser bundle.
export const github = {
  profile: () => get(`/users/${USER}`),
  repos: () => get(`/users/${USER}/repos?per_page=100&sort=updated&type=owner`),
}

export const GITHUB_USER = USER
