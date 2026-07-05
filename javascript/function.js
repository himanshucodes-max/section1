function addNums (a,b){
   var c=a+b;
    console.log(c);
}
addNums(34,23);
// console.log(c); // This will cause an error because 'c' is not defined in this scope kyuki var laga diya hai 

const getAvg =function(m1,m2,m3){
    let avg=(m1+m2+m3)/3;
   // console.log(avg);
   return avg;
}
 const result =getAvg(4,89,23);
 console.log(result);

 const factorial= (n)=>{
    let f=1;

    for(let i=1; i<=n; i++){
        f=f*i;
    }
    return f;
 }
 let fact=factorial(5);
 console.log(fact);
 let fact2=factorial(6);
 console.log(fact2);

