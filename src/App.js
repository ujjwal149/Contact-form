import Navigation from './Component copy/Navigation/Navigation';
import ContactForm from './Component copy/ContactForm/ContactForm';
import ContactHeader from './Component copy/contactHeader/ContactHeader';
import './App.css';


function App() {
  return ( 
  <>
    <Navigation />
    <div className='main_container'>
    <ContactHeader />
    <ContactForm />
    </div>

  </>
  );
}

export default App;
