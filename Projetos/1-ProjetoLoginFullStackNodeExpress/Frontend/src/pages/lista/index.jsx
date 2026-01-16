import { useEffect, useState } from "react" //é chamado toda vez que a tela carrega
import api from "../../services/api"

/* Passos para fazer a tarefa

//1) pegar o token do usuário que foi armazanado no localstorage, pois só assim ele terá acesso a sua lista
//2) para receber o token tem de ser pelo headers.authorization, estamos mandando para o backend o token dentro do headers.authorization Bearer ${token}
//3) mostrarmos na tela do frontend e para isso usaremos o useState

#### com isso fazemos 

*/
function ListarUsuarios(){

    //3) 
  const [allUsers, setAllUsers] = useState([]);

  async function loadUsers() {
    try {
       //1) 
      const token = localStorage.getItem('token');

       //2)
       // trocamos o response por data, dados mas mais especifico como se estivessemos entrando mais nas camadas, sesse comando vai procurar em data os usuarios
      const { data: { users } } = await api.get('/list-users', {
        headers: { Authorization: `Bearer ${token}` }
      });

       //3)
      setAllUsers(users);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
    }
  }


  useEffect(() => {
    loadUsers();
  }, []);







  return (
    <div className="flex flex-col max-w-2xl mx-auto mt-10 bg-green-400 p-8 border-amber-50 rounded-ee-md shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-black ">Lista de usuários</h2>
      <ul className="space-y-2">
      {allUsers && allUsers.length > 0 && allUsers.map((user) => {
  return (
    <li key={user.id} className="flex  flex-col bg-black p-4 rounded-xl">
      <p className="font-semibold">ID: {user.id}</p>
      <p className="font-semibold">Nome: {user.name}</p>
      <p className="font-semibold">Email: {user.email}</p>
    </li>
  )
})}

      </ul>
    </div>
  );
}

export default ListarUsuarios;
