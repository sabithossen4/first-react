
import './App.css'
import Food from './Food.jsx'
import Todo from './Food.jsx'
import Actor from './Actor.jsx'
import Singer from './Singer';
import Library from './summary.jsx';

function App() { 

  const actors =['Bappa Raj', 'Omar Sunni', 'Salman Shah','Josim','Eliyas Kancon'
  ];

  const singers = [
    { id:1, name: 'Dr. Mahfuz', age: 68},
    { id:2, name: 'Tahsan', age: 44},
    { id:3, name: 'Dr. Shvro Deb', age: 58}
    
  ]

  // const time = 50 ;

  const books = [
    { id:1, name: 'Marketing', price: 400},
    { id:2, name: 'Math', price: 600},
    { id:3, name: 'ICT', price: 300},
    { id:4, name: 'English', price: 700},
    
  ];
  return (
    <>      
      <h1>Vite + React</h1>

        
          <Library books={books}> </Library>
          
        

        {/* <Library address='Nil Khet'></Library>
        <Library address='Dhaka UNI'></Library>
        <Library address='Bangla Bazar'></Library> */}

      {/* {
        singers.map(singer => <Singer key={singer.id} singer={singer} > </Singer> )
      } */}

      {/* {
        actors.map(actor=> <Actor actor ={actor}> </Actor>)
      } */}



      {/* <Food task="Learn React" time={time} isDone = {true}></Food>
      <Food task="Revise JS" isDone = {false}></Food>
      <Food task="Take a shower" isDone = {true}></Food> */}




      
      {/* <Player name = 'Tamim' runs='5000'></Player>
      <Player name ='Shakib' runs='4000'></Player>

      <Developer name='hena'  tech='js'></Developer>
      <Developer name='sabana' tech='react'></Developer>
      <Developer name ='josim' tech='pithon'></Developer>
      <Developer name='salman sha'></Developer>

        <Selami event ="Roja Eid " amount="40"></Selami>
        <Selami event =" Eid er Bonas"></Selami>

      <Person></Person> 
      <Sports></Sports> 
          
      <Person></Person>      
      <Person></Person> 
      <Sports></Sports> 
      <Teem></Teem>   
      <br></br> 
      <br></br>
      <Teem></Teem>
      <Student></Student> */}      
      
    </>
  )
}



function Player({name,runs}){
  return(
    <div className='student'>
      <h3>Name: {name}  </h3>
      <h3>Runs: {runs}</h3>
    </div>
  )
}

function Developer(props){
  console.log(props)
  return(
    <div style={{
      border: '2px solid green',
      
    }}>
      <h3>Developer : {props.name} </h3>
      <p> Technology : {props.tech} </p>
    </div>
  )
}

function Person(){
  const age = 17; 
  const name = "Jolil";

  const personStyle = {
    color : 'blue',
    backgroundColor:'yellow'
    
  }
 return (
  <p style={personStyle}> I am a Person {name} {age}</p>
 )
}

function Sports() {
  return(
    
    <div>
      <h3>Cricket</h3>
      <p>Playing and loosing</p>
    </div>
  )
}

function Teem(){
  return(
    <h1>This is a React for</h1>
  )
}

function Student (){
  return(
    <div className='student'>
      <p> Name: </p>    
    <p> Id: </p>
    </div>
  )
}

function Selami({event='nai',amount=0}){
 return (
  <div className='student'>
  <h3>KOM Taka paise : {event} : {amount}</h3>
</div>
 )
}



export default App
