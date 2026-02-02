function sum (arr) {
    let total = 0;
    for (let num of arr) {
        total += num;
    }
    return total;
}
function average (arr) {
    if (arr.length === 0) return 0;
    return sum(arr) / arr.length;
}

function minimum (arr) {
    let smallest = arr[0];
    for (let num of arr) {
        if (num < smallest) {
            smallest = num;
        }
    }
    return smallest;
}
function maximum (arr) {
    let largest = arr[0];
    for (let num of arr) {
        if (num > largest) {
            largest = num;
        }
    }
    return largest;
}
function capitalize (str) {
    if (str.length === 0) return str;
    return str[0].toUpperCase() + str.slice(1).toLowerCase();
}
function reverseString (str) {
    let reversed = '';
    for (let char of str) {
        reversed = char + reversed;
    }
    return reversed;
}   

function countVowels (str) {
    let count = 0;
    const vowels = 'aeiouAEIOU';
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

const student = {
    name: 'John Doe',
    grades : [85, 92, 78, 90, 88],
    getAverageGrade: function() {
        return average(this.grades);
    },
    isHonorRoll: function() {
        return this.getAverageGrade() >= 90;
    }
};
console.log("Sum:", sum([1, 2, 3, 4]));
console.log("Average:", average([1, 2, 3, 4]));
console.log("Min:", min([5, 2, 9, 1]));
console.log("Max:", max([5, 2, 9, 1]));

console.log("Capitalize:", capitalize("hello"));
console.log("Reverse:", reverse("hello"));
console.log("Vowel Count:", countVowels("hello world"));

console.log("Student Average:", student.getAverage());
console.log("Honor Roll:", student.isHonorRoll());