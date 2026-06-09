import { useContext } from "react"
import TarefaContext from "../context/TarefaContext"
import { useRecoilValue } from "recoil"
import { filtroState } from "../recoil/Filtroatom"
import { tarefasFiltradasState } from "../recoil/TarefaSelector"
function CardTarefa() {
    const {
        atualizar,
        Carregar,
        remover, } = useContext(TarefaContext)
const tarefasFiltradas =
  useRecoilValue(tarefasFiltradasState)
    return (

        <div className='Tarefa'>
            {tarefasFiltradas.map((tarefa) => (

                <div key={tarefa._id} className='div'>
                    <p>{tarefa.title}</p>
                    <div className='div2'>
                        <input type="checkbox" checked={tarefa.concluida || false} onChange={async () => { await atualizar(tarefa), await Carregar() }} />
                        <button onClick={() => remover(tarefa._id)}>Deletar</button>
                    </div>


                </div>
            ))}
        </div>
    )
}

export default CardTarefa