import React ,{useEffect}from 'react'

function Usedoctitle2(count) {
    useEffect(()=>{
        document.title=`count - ${count}`
       },[count])
       
}

export default Usedoctitle2