import './App.css'
import NameForm from './NameForm'
import LoginForm from './LoginForm'
import ColorForm from './ColorForm'
import RegistrationForm from './RegistrationForm'
import Posts from './Posts'

function App() {

  return (
    <main className="app">
      <section className="form-block"><NameForm /></section>
      <section className="form-block"><LoginForm /></section>
      <section className="form-block"><ColorForm /></section>
      <section className="form-block"><RegistrationForm /></section>
      <section className="form-block"><Posts /></section>
    </main>
  )
}

export default App
