const expess=require('express');
const app=expess();
const cors=require('cors');
const pool=require('./db');



app.use(cors());
//get the client to send json data
app.use(expess.json());


//Routes

//create a todo
app.post('/todos',async(req,res)=>{

    //await
    try{
console.log(req.body);
const {description}=req.body;

//here Returning * is used to return the newly created todo item after inserting it into the database
const newTodo=await pool.query("INSERT INTO todo (description) VALUES($1) RETURNING *",[description]);
res.json(newTodo.rows[0]);
// res.json(newTodo);
    }
catch(err){
console.error(err.message);
}
})


//get all todos

app.get('/todos',async(req,res)=>{

    try{
const allTodos=await pool.query("SELECT * FROM todo");
res.json(allTodos.rows);
    }
    catch(err){
        console.error(err.message);
    }

})

 
//get a todo
// app.get('/todos/:subject',async(req,res)=>{  // then result will be { subject: 'random' }
//     try{
// console.log(req.params)
//     }

// catch(err){
//     console.error(err.message);
// }
// });



app.get('/todos/:id',async(req,res)=>{
    try{
// console.log(req.params)
// const Todo=await pool.query("SELECT * FROM todo WHERE todo_id=$1",[req.params.id]);
const {id}=req.params;
const Todo=await pool.query("SELECT * FROM todo WHERE todo_id=$1",[id]);
res.json(Todo.rows[0]);
    }

catch(err){
    console.error(err.message);
}
});//result will be { id: 'random' } where random is passed


//await

//update a todo


app.put('/todos/:id',async(req,res)=>{
    try{
const {id}=req.params;
const {description}=req.body;
        todos=await pool.query("UPDATE todo SET description=$1 WHERE todo_id=$2",[description,id]);
        res.json("Todo was updated");
    }
    catch(err){
        console.error(err.message);
    }
});

//delete a todo

app.delete('/todos/:id',async(req,res)=>{

    try{

        const {id}=req.params;
        const deleteTodo=await pool.query("DELETE FROM todo WHERE todo_id=$1",[id]);
        res.json("Todo was deleted");
    }
    catch(err){
        console.error(err.message);
    }
})






app.listen(5000,()=>{
    console.log("server is running on port 5000");
})