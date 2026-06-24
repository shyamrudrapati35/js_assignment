//task-1
// document.writeln(prompt('enter name'))

//task-2
// let status = confirm("Are you ready to join today's JavaScript training?")
// console.log(status)

//task-3
// alert("Welcome to Stackly Solutions!")
// console.log("Customer entered the website.")

//task-4
let name = prompt('enter name')
let age = prompt('enter age')
console.log(name, age)



//task-5
// let product_price = 15.46
// product_price = 16.12
// console.log(product_price)

//task-6
// let username = prompt('enter name')
// if (username === ''){
//   console.warn('invalid username')
// }else{
//   console.log(`Login Successful: ${username}`)
// }

// task-7
// alert("Website is under maintenance.")
// console.error('Error: Website is currently unavailable.')

//task-8
// var status = prompt("How was today's JavaScript session?")
// if (status === ''){
//   alert('enter valid feedback')
//   status
// }else{
//   console.log(status)
//   document.writeln(status)
// }

//task-9
let details = () => {
  console.log(document.getElementById('name').value);
  console.log(document.getElementById('city').value);
  console.log(document.getElementById('lang').value);
};

//task-10
let userDetails = () => {
  let userdeatils = ` 
                      Name : ${document.getElementById('userName').value}
                      Email : ${document.getElementById('email').value}
                      Mobile : ${document.getElementById('number').value}`;

  console.log(userdeatils);
};
