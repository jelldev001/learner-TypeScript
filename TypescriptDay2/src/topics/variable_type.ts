// ชนิดข้อมูลพื้นฐานใน TypeScript มีทังหมด 3 กลุ่มใหญ่ๆ ดังนี้
// 1. Primitive Types (ชนิดข้อมูลพื้นฐาน)
//2.Advanced Types (ชนิดข้อมูลขั้นสูง)
//3.Special Types (ชนิดข้อมูลพิเศษ)

//1. Primitive Types (ชนิดข้อมูลพื้นฐาน) ได้แก่
// a. Number (ตัวเลข)
export  const VaribleType = ()=> {
let age: number = 25;
let price: number = 19.99;    
console.log(age);
console.log(price)  
// b. String (ข้อความ)
let firstName: string = "John";
let lastName: string = 'Doe';
let fullName: string = firstName + " " + lastName;
console.log(fullName)
// c. Boolean (ค่าความจริง)
let isStudent: boolean = true;
let isEmployed: boolean = false;
console.log(isStudent)
console.log(isEmployed)
//2.Advanced Types (ชนิดข้อมูลขั้นสูง) ได้แก่
// a. Array (อาเรย์)
let numbers: number[] = [1, 2, 3, 4, 5];    
console.log(numbers)
let fruits: string[] = ["Apple", "Banana", "Orange"];
console.log(fruits)
const people : Array <string> = [ "Alice", "Bob", "Charlie"]; // อีกแบบหนึ่งในการประกาศอาเรย์  เริยกว่า Generic Array
console.log(people)
// b. Tuple (ทูเพิล)
let person: [string, number] = ["Alice", 30];
console.log(person)
// c. Enum (เอ็นัม)
enum color {
    Red ,
    green,
    blue
}
let favoriteColor: color = color.green;
console.log(favoriteColor)
// d. Object (ออบเจ็กต์)
const user : { name: string; age: number } []= [
    { name: "John", age: 25 },
    { name: "Jane", age: 30 }
]
console.log(user ) 
//3.Special Types (ชนิดข้อมูลพิเศษ) ได้แก่
// a. Any (ชนิดข้อมูลใดก็ได้)
let randomValue: any = 10;
randomValue = "Hello";
console.log(randomValue)
randomValue = true;
console.log(randomValue)
// b. Void (ไม่มีค่า)
function logMessage(message: string): void {
    console.log(message);}
logMessage("This is a log message.");
//c. nerver (ไม่มีวันเกิดขึ้น)
function throwError(message: string): never {
    throw new Error(message);}

    // unknown (ไม่ทราบชนิดข้อมูล)สมารกcheck ชนิดข้อมูลก่อนใช้งาน
    let unknownValue: unknown = 10;
    unknownValue = "Hello";
    console.log(unknownValue);
}