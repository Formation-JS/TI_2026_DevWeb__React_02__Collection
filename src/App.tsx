import './App.css'
import { PeopleTable } from './components/PeopleTable/PeopleTable.tsx';
import { getPeople } from './services/people.service.ts';

function App() {

  const people = getPeople();

  return (
    <>
      <h1>Demo 02</h1>
      <PeopleTable data={people} title='Exemple' />
    </>
  )
}

export default App
