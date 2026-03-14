export const Functointype = () => {

    const greet = (name: string, title?: string) => console.log("Hello" + name,title)
    // function มี parameter
    const sum = (...numbers: number[]) => {
        return numbers.reduce((accumulatar, currentElement) => accumulatar + currentElement, 0)
        //reduce คือการวนลูปเอาค่ามาบวกกัน
        //accumulatar คือค่าที่เก็บผลลัพธ์ชั่วคราว
        //currentElement คือค่าปัจจุบันที่กำลังถูกประมวลผล
        //0 คือ ค่าเริ่มต้นของ accumulatar
        //...numbers คือการรับค่าจำนวนมากเป็นอาเรย์

    }
    console.log(sum(1, 2, 3, 4, 5))
    greet("jelly cub ",)
    // overload function signature
    function process(x: number): number;
    function process(x: string): string;
    function process(x: boolean, y: number): boolean;

    function process(x: number | string | boolean, y?: number): number | string | boolean {
        if (typeof x === "number") {
            return x * 2;

        }
        if (typeof x === "string") {
            return x + x;
        }
        if (typeof x === "boolean" && typeof y === "number") {
            return x === true ? x : y
        }
        return x;
    }
    console.log(process(5))
    console.log(process("hi"))
    console.log(process(true,3))
    console.log(process(false,3))
// ใช้generic with arry adn object 
    function getFirsstEliment <T> (arr :T[]) {
        return arr[0]
    }
    console.log(getFirsstEliment([1,2,3,4,5]))
    console.log(getFirsstEliment(["a","b","c","d","e" ]))

}