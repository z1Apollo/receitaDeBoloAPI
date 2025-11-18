import axios from "axios"
import { useEffect, useState } from "react"
import { GlobalStyles } from "./assets/Utils/GlobalStyles"

function App() {

  
  interface Personagens{
    id: number,
    name: string,
    status: string,
    species: string,
    image: string,
    location: {
      name: string
    }
  }

  const [listaPersonagens, setListaPersonagens] = useState<Personagens[]>()

 async function buscarPersonagens(){
  try{
    const {data} = await axios.get("https://rickandmortyapi.com/api/character") 
    setListaPersonagens(data.results)
  }catch(error){
    console.log(error)
  }
 }

 useEffect(()=>{
  buscarPersonagens()
 },[])

  return (
    <>
    <GlobalStyles />
    
      <div>
        <h1>Rick and Morty Api</h1>
        {listaPersonagens && listaPersonagens.map((e)=>(
          <div key={e.id}>
            <img src={e.image} alt="" />
             <h2>{e.name}</h2>
             <p>{e.status}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
