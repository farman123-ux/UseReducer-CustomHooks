import { useState, useEffect } from 'react'

function useFetch(url) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [doneKey, setDoneKey] = useState('')

  const currentKey = `${url}-${retryCount}`
  const loading = doneKey !== currentKey

  useEffect(() => {
    let ignore = false

    async function loadData() {
      try {
        const response = await fetch(url)

        if (!response.ok) {
          throw new Error(`Request failed (${response.status}). Please try again.`)
        }

        const result = await response.json()
        if (!ignore) {
          setData(result)
          setError(null)
          setDoneKey(currentKey)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Something went wrong while fetching data.')
          setData(null)
          setDoneKey(currentKey)
        }
      }
    }

    loadData()

    return () => {
      ignore = true
    }
  }, [url, currentKey])

  function refetch() {
    setRetryCount((count) => count + 1)
  }

  return {
    data: loading ? null : data,
    loading,
    error: loading ? null : error,
    refetch,
  }
}

export default useFetch
