import Book from "./book.jsx";
// export default function Library(book){
//   return(
//    <div className='library'>
//      <h2>My National Center Library</h2>
//      <p> Address : {book.address} </p>
//    </div>
//   )
// }

export default function Library({ books }){
  return(
   <div>
     <h2>My National Center Library</h2>
     <p>Book collection : {books.length}</p>
     <p> Address :  </p>
     <ul>
         {
           books.map(book => <Book key={book.price} book={book}></Book> )
         }
     </ul>
   </div>
  )
}