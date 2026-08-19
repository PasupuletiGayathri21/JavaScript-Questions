let num_of_elements=Number(prompt("Enter the number of elements you want in an array"));
let arr=[];
for(let i=0;i<num_of_elements;i++){
    arr[i]=Number(prompt("enter the number you want to add"));
    
}
let max=arr[0];
function maxElement(arr){
    for(let j=1;j<arr.length;j++){
        if(arr[j]>max){
            max=arr[j]
        }
    }
    console.log(`Maximun elements in an array is ${max}`);

}
maxElement(arr);