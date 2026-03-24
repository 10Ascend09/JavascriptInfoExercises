function shuffle(array) {
    originalArray = array.slice();
    shuffledArrayLength = originalArray.length;
    newArray = [];
    // console.log(array);
    
    for (let i = 0; i < shuffledArrayLength; i++) {

        randomIndex = Math.floor(Math.random()*(shuffledArrayLength-i));

        newArray.push(originalArray[randomIndex]);
        // console.log(randomIndex,'\n',originalArray,originalArray[randomIndex],newArray);
        originalArray.splice(randomIndex,1);


    }
    return newArray;
}

let unshuffledArray = [1,2,3];
console.log("unsorted array\n",unshuffledArray);
console.log(shuffle(unshuffledArray));
console.log("after shuffle:\n", unshuffledArray);
console.log('start');

let count = {
  '123': 0,
  '132': 0,
  '213': 0,
  '231': 0,
  '321': 0,
  '312': 0
};

for (let i = 0; i < 1000000; i++) {
  shuffle(unshuffledArray);
  count[shuffle(unshuffledArray).join('')]++;
}

// show counts of all possible permutations
for (let key in count) {
  alert(`${key}: ${count[key]}`);
}
// console.log(unshuffledArray);

