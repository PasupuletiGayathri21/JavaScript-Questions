let n=Number(prompt("Enter the number of elements you want to enter"));
let input=[];
for(let i=0;i<n;i++){
    input[i]=Number(prompt("enter the number"));

}
let total= (n+1)*(n+1+1)/2;

let sum=0;
/*for(let i=0;i<n;i++){
    sum=sum+input[i];

}
let missingNum=total-sum;
console.log(`Missing Number is ${missingNum}`);
*/
function MissingNumber(input){
    for(let i=0;i<n;i++){
    sum=sum+input[i];
    }
    let missingNum=total-sum;
    console.log(`Missing Number is ${missingNum}`);

}
MissingNumber(input);
