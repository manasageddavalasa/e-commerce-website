import React from 'react'

function NameList() {
    const names=['bruce','clark','diana']
    const NamesList=names.map(name =><h2>{name}</h2>) 

  return (
    <div>
        {
        /* <h2>{names[0]}</h2>
        <h2>{names[1]}</h2>
        <h2>{names[2]}</h2> */


        
           names.map(name =><h2>{name}</h2>)
          // NamesList
           }
        </div>
        )     
}    
  
export default NameList






// function NameList() {
//     const persons=[
//         {
//         id:1,name:'bruce',age:30,skill:'react'
//     },
//     {
//         id:2,name:'clark',age:40,skill:'vue'
//     },
//     {
//     id:3,name:'diana',age:50,skill:'angular'
//     }
//     ]
//     const PersonList=persons.map(person=>(
//         <h2>
//           I am {person.name}.I am {person.age}.I know {person.skill}
//           </h2>
//           ))
//           return <div>{PersonList}</div>
//       }
//       export default NameList
