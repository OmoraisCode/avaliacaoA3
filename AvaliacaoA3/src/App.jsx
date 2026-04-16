import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <section>
          <h1>Bem vindo ao sistema de avaliação da SK</h1>
        </section>

        <section>
          <p className="p">Todas as avaliações estão prontas</p>
        </section>
      </div>
    </>
  )
}

export default App