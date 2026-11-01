import { useState, useEffect } from "react"
import axios from 'axios'

function Fetchingdatawithreducer() {
  //data flag to indicate the data fetching happening in the background
  const [loading, setLoading] = useState(true)
  //error msg  if there is error
  const [error, setError] = useState('')
  const [post, setPost] = useState({})

  //make the API call and set appropriate state
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => {
        setLoading(false)
        setPost(response.data)
        setError('')
      })
      .catch(error => {
        setLoading(false)
        setPost({})
        setError('something went wrong!')
      })
  }, [])
  return (
    <div>
      {loading ? 'Loading' : post.title}
      {error ? error : null}
    </div>
  )
}

export default Fetchingdatawithreducer