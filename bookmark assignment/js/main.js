
var BookmarkNameInput = document.getElementById('BookmarkName');
var BookmarkURLInput = document.getElementById('BookmarkURL');
var rowData = document.getElementById('rowData');
var itemList
if(localStorage.getItem('items') !==null){
    itemList = JSON.parse(localStorage.getItem('items'))
}else{
    itemList = [];
}

function addItem(e){
    if (e) e.preventDefault();
    if (
        validInput(BookmarkNameInput)&&
        validInput(BookmarkURLInput)
    ){
        var item = {
        name : BookmarkNameInput.value,
        url : BookmarkURLInput.value
    }
    itemList.push(item);
    localStorage.setItem('items' , JSON.stringify(itemList))
    displayItem();
    clearForm();
    }
}
function clearForm(){
    BookmarkNameInput.value = null
    BookmarkURLInput.value = null
}

function displayItem(){
    var cartona = '';
    for(var i = 0; i < itemList.length; i++){
        cartona +=`
                    <tr>
                        <td>${i}</td>
                        <td>${itemList[i].name}</td>
                        <td>
                        <button class="btn btn-success px-3 fw-bold">
                        <i class="fa-regular fa-eye px-1"></i>
                        Visit
                        </button>
                        </td>
                        <td>
                        <button  class="btn btn-danger px-3 fw-bold" onclick ="deleteItem(${i})">
                        <i class="fa-sharp fa-solid fa-trash"></i>
                        Delete
                        </button>
                        </td>
                    </tr>`
    }
    rowData.innerHTML = cartona;
}
function deleteItem(deletedIndex){
    itemList.splice(deletedIndex , 1);
    displayItem();
    localStorage.setItem('items' , JSON.stringify(itemList));
}
function validInput(element){
    var regex = {
        BookmarkName : /^[a-zA-Z0-9\s]{3,20}$/,
        BookmarkURL : /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/
    }
    
    if (regex[element.id].test(element.value)) {
        element.classList.add('is-valid')
        element.classList.remove('is-invalid')
        element.nextElementSibling.classList.add('d-none')
        
    }else{
        element.classList.add('is-invalid')
        element.classList.remove('is-valid')
        element.nextElementSibling.classList.remove('d-none')
    }
    
}