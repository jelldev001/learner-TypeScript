export const asyncPromise = () => {
    // การสร้างฟังขันที่มีการคืนค่าแบบ promise
    function simulateNetworkRequest(shouldSussess: boolean): Promise<string> {
        //pending คือสถนะยังไม่สำเร็จ
        //เมือ่อเราสร้าง promise ขื้นมามันจะอยู่ในสะถานะ pending ก่อน
        console.log("Simulating network request ....")
        return new Promise<string>((resolve, reject) => {
            setTimeout(() => {
                if (shouldSussess) {
                    console.log("success Resolved")
                    resolve("success")
                } else {
                    reject(new Error("not success fully "))
                }
            }, 3000)
        })
    }
    //  simulateNetworkRequest(true)
    //  simulateNetworkRequest(false)

    //++++++++++++++++++++++++++++++++++++ การใช้ .then and catch
    function promiseChainExample(): void {
        console.log("Example how use then and cathc ")
        simulateNetworkRequest(true)
            .then((result) => {
                console.log("ได้ข้อมูล ", result)
                return "ข้อมูลที่ผ่า่นการประมวนผล"
            }).then((processedData) => {
                console.log("ข้อมูลกำลังประมวนผล")

            }).catch((err) => {
                console.error("เกิดข้อผิดพลาด", err.message)
            }).finally(() => {
                //ทำงานเสมอไม่ว่า promise จะสำเร็จหรือล้มเหลว
                console.log("การทำงานเสมอ")
            })
    }
    promiseChainExample()


} 