import UseLocalStorage from './context/customHook/UseLocalStorage'

function Custom() {
  
 const [name,setName] =UseLocalStorage('username','')
  return (
    <>
      <input type="text" placeholder='Enter Your Name'
        value={name} onChange={(e)=>setName(e.target.value)}
      />
      <h2>Hello,{ name}</h2>
    </>
  )
}

export default Custom
