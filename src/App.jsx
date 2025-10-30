import './App.css'
import useCountStore from './store/countStore'
import { Container, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
  const { count, increment, decrement, reset, incrementBy, decrementBy } = useCountStore();

  return (
    <div className='App'>
      <h1>count: {count}</h1>
      <Container>
        <Button variant="outline-secondary" onClick={increment} >+1</Button>
        <Button variant="outline-secondary" onClick={decrement} >-1</Button>
        <Button onClick={reset} variant="danger" >reset</Button>
        <Button variant="outline-secondary" onClick={() => incrementBy(10)} >+10</Button>
        <Button variant="outline-secondary" onClick={() => decrementBy(10)} >-10</Button>
      </Container>
    </div>
    
  )
}

export default App
