
let phone = [["IPHONE XS" , 300 , 5] , ["SAMSUNG A36" , 500 , 10] , ["OPPO" , 250 , 15] ];

let edit = () => {
  let collection = +prompt("Enter Row Number ");
  let filed = +prompt("Enter Colume Number ");
  let newValue = prompt("Enter New Value ");
  if (newValue == undefined) {
    return;
  }
  phone[collection -1][filed -1] = newValue ;
  showData();
};

let showData = () => {
  let id = document.querySelectorAll(".id");
  let i = 0 ;
  id.forEach((id) => {
    id.textContent = i + 1;
    i++;
  });
  i = 0 ;
  let model = document.querySelectorAll(".model") ;
  model.forEach(model => {
    model.textContent = phone[i][0];
    i++;
  })
  i = 0 ;
  let price = document.querySelectorAll(".price");
  price.forEach(price => {
    price.textContent = phone[i][1] ;
    i++ ;
  })
  i = 0 ;
  let q = document.querySelectorAll(".qty");
  q.forEach(q => {
    q.textContent = phone[i][2];
    i++;
  })
};
let add = () => {
  let model = prompt("Enter New Model ");
  let price = +prompt("Enter Price ");
  let q = +prompt("Entre QTY ");
  let newPhone = [] ;
  newPhone.push(model);
  newPhone.push(price);
  newPhone.push(q);
  phone.push(newPhone);
  let table = document.getElementById("DATA").getElementsByTagName("tbody")[0];
  let newRow = table.insertRow(-1);
  let cell1 = newRow.insertCell(0);
  let cell2 = newRow.insertCell(1);
  let cell3 = newRow.insertCell(2);
  let cell4 = newRow.insertCell(3);
  cell1.classList = "id";
  cell2.classList = "model" ;
  cell3.classList = "price" ;
  cell4.classList = "qty" ;
  showData();
};
let delet = () => {
  let rowId = +prompt("Enter Row ID ");
  if(rowId == 0){
    return ;
  }
  let table = document.getElementById("DATA").getElementsByTagName("tbody")[0];
  if(rowId == phone.length){
    table.deleteRow(-1);
  }else{
    table.deleteRow(rowId - 1);
  }
  phone.splice(rowId -1 , 1);
  showData();
};
