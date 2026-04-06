import './App.css'
import Btnstatus from './Btnstatus'

function App() {
  return (
    <>
    <Btnstatus name='Ahmad' isLoginedIn={true}/>
    <Btnstatus name='Gaust' isLoginedIn={false}/>
    </>
  )
}

export default App
