import { useFormStatus } from 'react-dom'


export function ButtonSubmit(){

  //pending é quando o formulario esta carregando, entao o usestatus é como se fosse um load, ele fica tru quando clicarmos para enviar o formulario, depois que acabar ele fica falso
  const { pending } = useFormStatus()


  return(
      <div>
            <button type="submit" disabled={pending}>{/*se o peiding for true desativamos o botao*/}
            {pending ? "enviando dados..." : "cadastrar"}{/*se o peiding for true ele envia os dados se nao cadastra */}
            </button>

            {pending && <p>estamos enviando seu formulário</p>}{/*se o peiding for true executa o que ta depois de &&*/}
      </div>
  )
}