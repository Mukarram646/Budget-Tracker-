// Getting All Elements
var budget = Number(localStorage.getItem("my_salary")) || 0
var expense_list = JSON.parse(localStorage.getItem("my_expense")) || []
var expense_number = JSON.parse(localStorage.getItem("my_expense_number")) || 0
let ad_budget = document.getElementById("ad_budget_input");
let user_budget_enter;
let exp_list = document.getElementById("exp_list")
let ad_title = document.getElementById("ad_title");
let ad_amount = document.getElementById("ad_amount");
let user_amount_enter;
let Show_budget = document.getElementById("show_budget")
let show_balance = document.getElementById("show_balance")
let show_expense = document.getElementById("show_expense")
let reset_all_btn = document.getElementById("reset_all_btn")


function my_foreach_func(item, index) {

console.log("item",item);

  let exp_list = document.getElementById("exp_list")
  let my_list_div=document.createElement("div")
  let my_li = document.createElement("li")
  let my_span1 = document.createElement("span")
  let my_span2 = document.createElement("span")
  let my_span3 = document.createElement("span")
  let my_span4= document.createElement("span")
  my_span3.setAttribute("onclick",`dlt_one_fun('${index}')`)
my_span3.setAttribute("class","list_btn1")
my_span1.setAttribute("class","my_list_title")
my_span2.setAttribute("class","My_li_amt")
my_span4.setAttribute("onclick",`edit_list_func('${index}')`)
my_span4.setAttribute("class","list_btn2")
my_list_div.setAttribute("class","my_list_div")
  
  my_span1.innerText = item.ad_title
  my_span2.innerText = item.ad_amount
  my_span3.innerHTML = `<i class="fa-solid fa-trash"></i>`
  my_span4.innerHTML = `<i class="fa-solid fa-pen"></i>`



  my_li.appendChild(my_span1)
  my_li.appendChild(my_span2)
  my_li.appendChild(my_span3)
  my_li.appendChild(my_span4)
  my_list_div.appendChild(my_li)
  

  exp_list.appendChild(my_list_div)

  console.log(my_list_div);
  

}

function show_now() {
  budget = Number(localStorage.getItem("my_salary")) || 0
  Show_budget.innerHTML = budget
  expense_number = JSON.parse(localStorage.getItem("my_expense_number")) || 0
  show_expense.innerHTML = expense_number
  show_balance.innerHTML = budget - expense_number
  let exp_list = document.getElementById("exp_list")
  exp_list.innerHTML = ''
 expense_list = JSON.parse(localStorage.getItem("my_expense")) || []

  expense_list.forEach(my_foreach_func)

  ad_budget.value=''
  ad_amount.value=''
  ad_title.value=''
}

show_now()
function close_model(params) {
  document.getElementById("pop_up_container").style.display='none'
  
}

function open_model(params) {
  document.getElementById("pop_up_container").style.display='flex'
  
}

function Add_budget_fun() {

if(ad_budget.value!==""){

  user_budget_enter = Number(ad_budget.value) + budget
  localStorage.setItem("my_salary", user_budget_enter)
  show_now()
  ad_budget.value = "";
    show_alt1()

}
else{
show_alt3()
}
}

function add_Expense_func() {


  if (ad_amount.value!==""&&ad_title.value!=="") {
    
    console.log(ad_amount.value);
    
    ad_title = document.getElementById("ad_title");
   ad_amount = document.getElementById("ad_amount");
    user_amount_enter = Number(ad_amount.value)
  
    let my_obj = {
      ad_title: ad_title.value,
      ad_amount: user_amount_enter
    }
  
  
    expense_list.push(my_obj)
  
    let calculate_expense = 0
    expense_list.forEach((element, index) => {
      calculate_expense = calculate_expense + element.ad_amount
  
  
  
    });
  
  
    localStorage.setItem("my_expense", JSON.stringify(expense_list))
    localStorage.setItem("my_expense_number", JSON.stringify(calculate_expense))
  
    show_now()
    show_alt2()
  }
else{
show_alt3()  
}

}

function dlt_all_func() {
  localStorage.clear()
  show_now()
}

function dlt_one_fun(item) {
  
console.log(item);
expense_list.splice(item,1)
console.log(expense_list);


let calculate_expense = 0
  expense_list.forEach((element, index) => {
    calculate_expense = calculate_expense + element.ad_amount



  });
  console.log(calculate_expense);
  
 localStorage.setItem("my_expense", JSON.stringify(expense_list))
  localStorage.setItem("my_expense_number", JSON.stringify(calculate_expense))

  show_now()
// console.log(expense_list);


}

function edit_list_func(index) {
  open_model()
  let my_edit_btn=document.getElementById("my_edit_btn")
  my_edit_btn.setAttribute("onclick",`save_andupdate(${index})`)
  console.log(index);
  



}

function save_andupdate(index){
  console.log(expense_list);

  let ad_title1 = document.getElementById("ad_title1");
let ad_amount1 = document.getElementById("ad_amount1");
  expense_list[index]={
   ad_title:ad_title1.value,
  ad_amount: ad_amount1.value
  }
  console.log(expense_list);



  
  let calculate_expense = 0
  expense_list.forEach((element, index) => {
    calculate_expense = calculate_expense + element.ad_amount



  });


  localStorage.setItem("my_expense", JSON.stringify(expense_list))
  localStorage.setItem("my_expense_number", JSON.stringify(calculate_expense))

  show_now()
  close_model()
  ad_title1.value=''
  ad_amount1.value=''
  

}

function cancel(){
  console.log("hi");
  close_model()
}

function show_alt1() {

  Swal.fire("Budget Added !");
}

function show_alt2() {

  Swal.fire("Expense Added !");
}

function show_alt3() {

Swal.fire({
  icon: "error",
  text: "Please Enter Something!",
 
});}
