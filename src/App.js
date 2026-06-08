
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';

function App() {
  return (
    <>
  {/*<Navbar title="TextUtils2" aboutText="About TextUtils"/> This is a component and we pass the two props and render it*/}
    {/*<Navbar />*/}
<Navbar title="TextUtils"/>
<div className="container my-3">
  <TextForm heading="Enter the text to analyze below"/>
</div>
</>


    
  );
}

export default App;
