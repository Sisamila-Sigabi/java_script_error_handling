try {
  function VUI(name, age) {
    if (name.trim() === "") {
      throw console.error("Name must be a non-empty string");
    }
    if (age < 0) {
      throw console.error("age must a be a positive number");
    }
    console.log(`valid name input is ${name} valid age input is ${age}`);
  }
} catch {
  console.log("Error");
}
VUI("Sisamila", 21);

function error_demo(type) {
  try {
    switch (type) {
      case "ref":
        console.log(undefined);
        break;
      case "type":
        let num = 6 || 7;
        num.toUpperCase();
        break;
      case "range":
        let numb = 33;
        numb.toPrecision(1738);
        break;
      default:
        console.log("No error generated ");
    }
  } catch {
    console.log("Error in error");
  }
  error_demo("reference");
  error_demo("type");
  error_demo("range");
}
console.log("String helper functions:");
function toUpperCase(str) {
  up = str.toUpperCase();
  return up;
}
function reverse(str) {
  rev = str.split("").reverse().join("");
  return rev;
}
function count(str) {
  return str.length;
}
function isPalindrome(str) {
  //let str = "radar";
  rev = str.split("").reverse().join("");
  if (rev === str) {
    // console.log("This is a palindrome");
    return true;
  } else {
    // console.log("This is not a palindrome");
    return false;
  }
}
console.log(toUpperCase("stake"));
console.log(reverse("steak"));
console.log("The amount of characters is " + count("Bonanza"));
console.log(
  isPalindrome("racecar") == true
    ? "This is a palindrome"
    : "This is not a palindrome",
);
console.log("helper array functions:");
const aray = [3, 7, 9, 24, 32, 54, 62, 73, 48, 67];
function max(aray) {
  return Math.max(...aray);
}
function min(aray) {
  return Math.min(...aray);
}
function sum(aray) {
  return aray.reduce((sum, num) => sum + num, 0);
}
console.log("The maximum number in the array is " + max(aray));
console.log("The minimum number in the array is " + min(aray));
console.log("The sum of the numbers in the array is " + sum(aray));
