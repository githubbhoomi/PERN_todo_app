import React, { Fragment, useState } from 'react'

const EditTodo = ({todo}) => {
  console.log(todo);
  const [description, setDescription] = useState(todo.description);
  const [showModal, setShowModal] = useState(false)


  //edit description function


  const updateDescription=async(e)=>{
    //preventing the default behavior of the form which is to refresh the page when we submit the form
    e.preventDefault();
    try{
const body={description};
const response=await fetch(`http://localhost:5000/todos/${todo.todo_id}`,{
  method:"PUT",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify(body)
    })
    // console.log(response);
  }
    catch(err){
      console.error(err.message);
    }
    window.location="/";//used to refresh the page after updating the description so that we can see the updated description in the list of todos
  }

  return (
    <Fragment>
      <button 
        type="button" 
        className="btn btn-warning" 
        onClick={() => setShowModal(true)}
        data-target={`#id${todo.todo_id}`}
      >
        Edit
      </button>

{/* //here in dev id will be id1 id2 id3 etc. so we can use that to open the modal and close the modal when we click on close button or edit button */}
      <div className={`modal ${showModal ? 'show' : ''}`} style={{ display: showModal ? 'block' : 'none' }} id={`id${todo.todo_id}`}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Todo</h4>
              <button 
                type="button" 
                className="close" 
                onClick={(e) => {setShowModal(false); updateDescription(e)}}
              >
                &times;
              </button>
            </div>

            <div className="modal-body">
              <input type="text" className="form-control" value={description} onChange={(e)=>{setDescription(e.target.value)}}/>
            </div>

            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-warning" 
                onClick={(e) => {setShowModal(false); setDescription(todo.description); updateDescription(e)}}
              >
                Edit
              </button>
              <button 
                type="button" 
                className="btn btn-danger" 
                  onClick={(e) => { setShowModal(false); setDescription(todo.description) }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {showModal && <div className="modal-backdrop fade show"></div>}
    </Fragment>
  )
}

export default EditTodo
