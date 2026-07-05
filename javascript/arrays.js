const arr =['hello','27','false','null'];
console.log(Array.isArray(arr));

const movies =['tere naam','sultan','3idots','bazzigar','dhurandhar','bewi no.1'];



console.log(movies[2]);
console.log(movies.indexOf('3idots'));
console.log(movies.at(-2));
// slicing slice mjaha tak chahiye index m uuse ek aage ki index value assign krna hota hai taki wo terminal pe aa jaye
console.log(movies.slice(1,4));
console.log(movies.slice(-3));
console.log(movies.slice(-3,50));

// adding and remeoving element in arrays
movies.push('jungle');//add element in last end point in array 
movies.unshift('flash');//add element in startpoint in arrays
console.log(movies);

movies.pop();
movies.shift();
console.log(movies);
// removing element
// movies.splice(2,2);//pheli value deti hai indexing value aur dusri value kam krti hai ki kitne element remove krna hai arrya list se
// movies.splice(2,2,'superman', 'aquaman')//isme elemnt usse index pe add bhi kr deta haijaha remove kiya hai

movies.splice(2,0,'ironman');//ye bina element ko remove kre hi  add kr deta hai
console. log(movies);


