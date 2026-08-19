let input=prompt("Enter the string").toLowerCase();
let vowels="aeiou";
vowels=vowels.split('');
let count=0;
let found=[];

for(let i=0;i<input.length;i++){
    for(let j=0;j<vowels.length;j++){
        
        if(input[i]==vowels[j] && !found.includes(input[i])){
            count=count+1;
            found.push(input[i]);
            
            
        }
        

    }
    

    
}
console.log(count);