let input = document.querySelector(".add-input");
let arr = [];
let ol = document.querySelector(".list");

function AddTodo()
{
    ol.innerHTML = "";
    arr.push(input.value);
    for(let i = 0; i < arr.length; i++)
    {
        ol.innerHTML += `<li>${arr[i]} <button onclick=EditTodo(${i})>Edit</button> <button onclick=DeleteTodo(${i})>Delete</button></li>`
    }
    input.value = "";
}

function DeleteTodo(index){
    ol.innerHTML = "";
   arr.splice(index,1);
   for(let i = 0; i < arr.length; i++)
   {
       ol.innerHTML += `<li>${arr[i]} <button onclick=EditTodo(${i})>Edit</button> <button onclick=DeleteTodo(${i})>Delete</button></li>`
   }
}

function EditTodo(index){
    ol.innerHTML = "";
    let edit = prompt("Edit Todo");
    arr.splice(index,1,edit);
   for(let i = 0; i < arr.length; i++)
   {
       ol.innerHTML += `<li>${arr[i]} <button onclick=EditTodo(${i})>Edit</button> <button onclick=DeleteTodo(${i})>Delete</button></li>`
   }

}