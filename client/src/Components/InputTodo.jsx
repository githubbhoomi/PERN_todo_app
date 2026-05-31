import React,{Fragment,useState} from 'react'

const InputTodo = () => {
  const [description, setDescription] = useState('');
 const onSubmitForm=async (e)=>{
  e.preventDefault();//prevents the default action of the form which is to refresh the page
  try{
    const body={description};
    const response=await fetch("http://localhost:5000/todos",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(body)
    })
    console.log(response);

  }
  catch(err){
    console.error(err.message);
}
}

  return (
    <Fragment>
      <h1 className='text-center mt-5'>Pern ToDo list</h1>
      <form className='d-flex mt-5' onSubmit={onSubmitForm}>
        <input type="text" className='form-control' placeholder='Add ToDo' value={description} onChange={e=>setDescription(e.target.value)}/>
      <button className='btn-success'>Add</button>
      </form>
    </Fragment>
  )
}

export default InputTodo
