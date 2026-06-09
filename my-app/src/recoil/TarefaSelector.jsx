import { selector } from "recoil";
import { TarefaState } from "./TarefaAtom";
import { filtroState } from "./Filtroatom";
export const tarefasFiltradasState = selector({
 key: "tarefasFiltradasState",

 get: ({ get }) => {
  
  const taref = get(TarefaState);
  const filtro = get(filtroState);
 
    if (filtro === "concluida") {

      return taref.filter(
        (tarefa) =>
          tarefa.concluida
      )
    };

    if (filtro === "pendentes") {

      return taref.filter(
        (tarefa) =>
          !tarefa.concluida
      )
    }

    return taref
},
})
  