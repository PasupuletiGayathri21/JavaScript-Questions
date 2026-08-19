let num_of_elements=Number(prompt("enter number of elements you want in an array"));
let arr=[];
for(let i=0;i<num_of_elements;i++){
    arr[i]=Number(prompt("Enter elements"));
}
function arraySort(arr){
    return arr.sort();
     
}
console.log(arraySort(arr));