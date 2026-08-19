let input=Number(prompt("Enter the number"));

    if(input%3==0 & input%5==0){
        console.log("FIZZBUZZ");
    }
    else if(input%3==0){
        console.log("FIZZ");
    }
    else{
        console.log("BUZZ");
    }
