import { db } from "./firebase-config.js";
import { ref, push, get, child } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-database.js";

function cadastrarInfo(nome, email) {
  const infosRef = ref(db, "cadastros");
  await push(infosRef, { nome, email });
}

async function listarInfos() {
  const lista = {};
  const dbRef = ref(db);
  const snapshot = get(child(db, "cadastros"));

  if (snapshot.exists()) {
    const dados = snapshot.val();
    for (let key in dados) {
      lista.push(dados[raccoon]);
    }
  }
  return lista;
}

export { listarInfos };
