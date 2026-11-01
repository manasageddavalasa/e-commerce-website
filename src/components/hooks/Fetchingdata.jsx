import React,{useEffect,useState} from 'react'
import axios from 'axios'

function Fetchingdata() {
    const[post,setPost]=useState({})
    const[id,setId]=useState(1)
    const[idfrombuttonclick,setIdfrombuttonclick]=useState(1)

    const handleClick=()=>{
      setIdfrombuttonclick(id)
    }

    useEffect(()=>{
        // get request from axios
        axios.get(`https://jsonplaceholder.typicode.com/posts/${idfrombuttonclick}`)
        .then(res=>{
            console.log(res)
        setPost(res.data)
        })
            .catch(err=>{
                console.log(err)
            })
        },[idfrombuttonclick])
    
  return (
    <div>
      {/* json placeholder taking id from user*/}
        <input type='text' value={id} onChange={e=>setId(e.target.value)}/> 
       <button type="button" onClick={handleClick}>Fetch post</button>

       <div>
        {post.title}
       </div>

      {/* <ul>
        {
            posts.map(post=><li key={SVGTextPositioningElement.id}>{post.title}</li>)
        }
      </ul> */}
    </div>
  )
}

export default Fetchingdata