
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'


function App() {
  return (
    <main className="min-h-screen bg-slate-900 px-4 py-10 text-white">
      <section className="mx-auto w-full max-w-2xl">
        <h1 className="text-3xl font-bold">Learn Redux Toolkit</h1>
        <AddTodo />
        <Todos />
      </section>
    </main>
  )
}

export default App
