let arrayForTests = [1,2,3,4,5,6,7,8,9,10,11];

function filterRangeInPlace(arrayOfNumbers, floorNumber, ceilNumber) {
    for (let i = 0; i < arrayOfNumbers.length; i++) {
        let numberValue = arrayOfNumbers[i];
        if (numberValue < floorNumber || numberValue > ceilNumber) {
            arrayOfNumbers.splice(i,1);
            i--;
        }
    }
}

console.log(arrayForTests);
filterRangeInPlace(arrayForTests,0,4);
console.log(arrayForTests);