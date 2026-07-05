const Nums=[5,8,7,2,1,6];

for(let i=0; i < Nums.length; i++){
    console.log(Nums[i]);
}

console.log('------for of loops-----');
for(let n of Nums){
    console.log(n);
}

//call back function isme apne aapko function ko as a parameter pass krna hota hai aur wo function uske ander call ho jata hai

Nums.forEach( (a, b, m,)=>{ //parameter me 3 value pass hoti hai a=element, b=index, m=original array
    console .log(a , b, m );

})
//ye teen tarika hai traversal ko use call krne ka 

for(let n of Nums){
    if(n%2===0){
        console.log (n);
    }
}
for(let n of Nums){
    console .log(n**2, );
}

const prices =[120,3400,500,200,780,700];



for (let p of prices){
    if(p>500){
        console.log(p);
    }
}
//apply discount of 5% on all prices and print the discounted price

for (let p of prices){
    let discountedPrice = p - (p * 0.05);
    console.log(discountedPrice);
}
