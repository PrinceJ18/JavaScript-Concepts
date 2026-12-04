let todo = [];

let req = prompt("Enter your request")

while(true){
    if(req==="quit"){
        console.log("Quitting App");
        break;
    }

    else if(req==="list"){
        console.log("--------------");
        for(i=0; i<todo.length; i++){
            console.log(i, todo[i]);
        }
        console.log("--------------");
    }

    else if(req==="add"){
        let task = prompt("Enter task to add");
        todo.push(task);
        console.log("task added");
    }

    else if(req==="delete"){
        remove = Number(prompt("Enter task index to delete"));
        todo.splice(remove, 1);
        console.log("task deleted");
    }

    else{
        console.log("wrong request");
    }

    req = prompt("Enter your request");
}