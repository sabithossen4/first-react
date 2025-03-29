//  export default function Food(props) {
//   return(
//       <li> Task : {props.task}</li>
//   )
//  }

//  export default function Food({task}) {
//   return(
//       <li> Task : {task} </li>
//   )
//  }

//  export default function Food({task, isDone, time= 0}) {
//   if(isDone === true){
//     return <li> Done: {task} Duration : {time}</li>
//   }
//   // else{
//   //   return <li> Pending : {task}</li>
//   // }
//   return <li> To be done</li>
//  }

// export default function Food({task, isDone, time= 0}) {
//     return isDone ?
//       <li>Done: {task} time 
//             : {time}</li>
//           : <li> Not Done: {time}</li>
//    }


// export default function Food({task, isDone, time= 0}) {
//   return isDone &&
//     <li>Done: {task} time 
//           : {time}</li>
//  }


//  export default function Food({task, isDone, time= 0}) {
//       return isDone || <li> Not Done: Tasks {task} {time}</li>
//      }

// export default function Food({task, isDone, time= 0}) {
//   let listItem;
//     if(isDone === true){
//       listItem= <li> Done: {task} Duration : {time}</li>
//     }
//     else{
//       listItem= <li> Pending : {task}</li>
//     }
//     return listItem
   
//    }


// export default function Food({task, isDone, time= 0}) {
//     const displayTime= time? time : 100;
//   let listItem;
//     if(isDone === true){
//       listItem= <li> Done: {task} Duration : {displayTime}</li>
//     }
//     else{
//       listItem= <li> Pending : {task}</li>
//     }
//     return listItem   
//    }


export default function Food({task, isDone, time= 0}) {
  // const displayTime= time? time : 100;
let listItem;
  if(isDone === true){
    listItem= <li> Done: {task} Duration : { time ? 'I am a done ' : 'Not done yeat'}</li>
  }
  else{
    listItem= <li> Pending : {task}</li>
  }
  return listItem   
 }