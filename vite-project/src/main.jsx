import React  from 'react'
import ReactDOM from 'react-dom/client'

import App from './App.jsx'

// function MyApp(){

//     return (

//         <div> 
            
            
//           <h1>this the my first custom app based on the react series</h1>


//         </div>
//     )

// }
   


//    const reactElement = {
     
//     type:'a',
//     props:{
//         href:'https:google.com',
//         target:'_blank'
//     },

//     children:'click me to visit the google'
//    }

   const anotherUser = "Rakesh Gupta"
   
  const anotherElement = (
    <a href="https://google.com" target = '_blank'>visit google</a>
  )
   

   // now with the help of the react we  want to create the element.
  
    const reactElement = React.createElement(

      'a',
      {href: 'https://google.com', target:'_blank'},
      'click me to visit google',
      anotherUser

    )



ReactDOM.createRoot(document.getElementById('root')).render(
 
    // <App />
    //  anotherElement


    reactElement
)
