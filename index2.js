
document.querySelector("#form").addEventListener("submit",myFunction);
var todolist =JSON.parse(localStorage.getItem("todo3"))||[];


function myFunction(event){
    event.preventDefault();
    var name =document.querySelector("#name").value;
    var quantity= document.querySelector("#qty").value;
    var profile = document.querySelector("#url").value;

    var todoObj={
        itemName:name,
        itemQty:quantity,
        itemProfile:profile
    }
    todolist.push(todoObj);
    localStorage.setItem("todo3",JSON.stringify(todolist));
   loadTodos();
    event.target.reset();

}
console.log(todolist);

function loadTodos(){
    document.querySelector("tbody").innerHTML="";




    todolist.forEach((todo,index)=>{
        var tr = document.createElement("tr");
        var td1= document.createElement("td");
        td1.innerText=todo.itemName;

        var td2 = document.createElement("td");
        td2.innerText = todo.itemQty;

        var td3 = document.createElement("td");
        var img = document.createElement("img");
        img.src=todo.itemProfile;
        img.style.width="100px";
        img.style.height="100px";
        img.style.borderRadius="50%";
        td3.append(img);


        var td4 = document.createElement("td");
        var deleteBtn = document.createElement("button");
        deleteBtn.innerText="Delete";
        deleteBtn.addEventListener("click",()=>deleteTodo(index));

        td4.append(deleteBtn);


         tr.append(td1,td2,td3,td4);

         document.querySelector("tbody").append(tr);


    })



}

function deleteTodo(index){
    todolist.splice(index,1);
    localStorage.setItem("todo3",JSON.stringify(todolist));
    loadTodos();
}





loadTodos();