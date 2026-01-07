import './App.css';
import Counter from './components/Counter';
import Form from './components/Form';
import List from './components/List';
import Login from './components/Login';
import Notification from './components/Notification';
import Student from './components/Student';
import ThemeToggle from './components/ThemeToggle';
import TimerApp from './components/Timer';
import Toggle from './components/Toggle';

function App() {
  return (
    <div className="App">
      <Student name="Nivetha" course="Web Development" batch="2027" /> 
      {/* Syntax:
      const [stateValue,setStateValue]=useState(initialValue);
      const-keyword
      stateValue-Value inside the State
      setStateValue-Function -call this function to change the setStateValue
      useState-Hook function
      initialValue-starrt value of the state */}
      
      <Counter />
      <Login />
      <Notification />
      <Toggle /> 
      <Toggle /> 
      <Form /> 
      <TimerApp />
      <ThemeToggle />
      <List />
      
    </div>
  );
}

export default App;






