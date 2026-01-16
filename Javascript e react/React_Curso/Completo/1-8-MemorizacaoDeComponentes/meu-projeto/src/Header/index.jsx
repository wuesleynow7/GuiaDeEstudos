import { memo } from 'react'
import './header.css'


export const Header = memo( ({ name }) => {
  console.log("componente header renderizou")
  return (
   <h3 className= 'header' >bem vindo {name}</h3>
  )
})

