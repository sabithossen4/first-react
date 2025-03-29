import './App.css'
export default function Book({book}){
  console.log(book)
  return(
    <div className='book'>
        <li>Name : {book.name},  Price : {book.price} </li>
    </div>
  )
}