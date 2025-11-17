"use strict";

const fetchData = async () => {
 const res= await fetch('http://127.0.0.1:5501/data/user.json');
 const response= await res.json();
    return response;
}
// const data = fetchData();
// console.log("fetchData", data);

 


//  data.map(test => {
//     document.getElementById('user').innerHTML += `
//     <p><b>Name:</b> ${test.name}</p>
//     <p><b>Age:</b> ${test.age}</p>`
//  })
fetchData().then(data => {
  console.log("Data from JSON:", data);
  data.map(test => {
    document.getElementById('user').innerHTML += `
      <p><b>Name:</b> ${test.name}</p>
      <p><b>Age:</b> ${test.age}</p>
      <p><b>gender:</b> ${test.gender}</p>
      <p><b>number:</b> ${test.number}</p>
      <p><b>image:</b> <img src="${test.image}" alt="User Image"></p>
      <hr/>
    `;
  });
});