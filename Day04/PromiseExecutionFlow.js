//Interview Question : What is the execution flow of promise in JavaScript?
// https://event-loop-javascript-visualizer.netlify.app/

console.log('Start');
 
const promise = new Promise((resolve) => {
  console.log('Inside Promise');
  resolve('Resolved'); //---> call back will be registered
});
 
promise.then((res) => console.log(res));
 
console.log('End');

/*
Print the output :  in Execution Order

Start
Inside Promise
End
Resolved
*/