// src/App.jsx
import Bienvenue from './components/Bienvenue';
import Compteur from './components/Compteur';
import Formulaire from './components/Formulaire';
import ListeCourses from './components/ListeCourses';
import TodoApp from './components/TodoApp';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>TP3 React</h1>
      </header>
      
      <section className="exercise-section">
        <h2>Exercice 1</h2>
        <Bienvenue nom="Zaineb" />
      </section>
      
      <section className="exercise-section">
        <h2>Exercice 2</h2>
        <Compteur />
      </section>
      
      <section className="exercise-section">
        <h2>Exercice 3</h2>
        <Formulaire />
      </section>
      
      <section className="exercise-section">
        <h2>Exercice 4</h2>
        <ListeCourses />
      </section>
      
      <section className="exercise-section">
        <h2>Todo List</h2>
        <TodoApp />
      </section>
    </div>
  );
}

export default App;