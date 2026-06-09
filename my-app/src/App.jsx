import CardTarefa from "./Componentes/CardTarefa"
import { useState, useEffect, useMemo, useContext } from 'react'
import Tarefa from './Componentes/Tarefa.jsx'
import "./Visual/app.css"
import useTudo from "./Componentes/hookpersonalizado.jsx"
import { Cria_Tarefa, Pegar_Tarefa, enviar, deletar, atualizar } from "./Componentes/funcoes.jsx"
import TarefaContext from "./context/TarefaContext"
import { filtroState } from "./recoil/Filtroatom.jsx"
import { TarefaState } from "./recoil/TarefaAtom.jsx"
import { useRecoilState } from "recoil"
function App() {
  const { valor, onChange, limpar } = useTudo()
  const [taref, setTarefa] = useRecoilState(TarefaState)
  const [filtro, setFiltro] = useRecoilState(filtroState)


  async function adicionar() {
    await Cria_Tarefa(valor)

    await Carregar()

    limpar()
  }

  async function Carregar() {
    const dadosGET = await Pegar_Tarefa()
    console.log(dadosGET)
    setTarefa(dadosGET)
  }

  useEffect(() => {
    Carregar()

  }, [])

  async function remover(_id) {

    await deletar(_id)

    setTarefa(
      taref.filter((tarefa) => tarefa._id !== _id)
    )
  }

  return (
    <div>
      <h1>Lista de Tarefas</h1>
      <div className={"formulario"}>
        <Tarefa
          nomeTarefa={"Nome da Tarefa"}
          botao={adicionar}
          valor={valor}
          onChange={onChange}
          onSubmit={enviar}
        ></Tarefa>
        <select onChange={(e) => setFiltro(e.target.value)}>
          <option value="">
            Todos
          </option>
          <option value="concluida">
            Tarefas Concluidas
          </option>
          <option value="pendentes">
            Pendentes
          </option>
        </select>

      </div>


      <TarefaContext.Provider value={{
        atualizar, Carregar, remover

      }}>

        <CardTarefa />

      </TarefaContext.Provider>

    </div>
  )
}

export default App
