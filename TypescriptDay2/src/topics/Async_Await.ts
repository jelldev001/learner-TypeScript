export const Async_Await = () => {
   console.log("Async_Await")

   const getData = async () => {
      try {
         const response = await fetch("https://jsonplaceholder.typicode.com/users/4")
         const data = await response.json()
         console.log("user data :", data)

      } catch (err) {
         console.error("failed to fetch user data ")
      }
   }
   getData()
   // ++++++++++++++++++++++++++++++++++การใช้ promise with Async adn Await
   interface user {
      id: number,
      name: string,
      email: string,
      phone : string
   }
   //Promise<user> เป็นการ return ถ้าไม่มีค่า return ก็จะใช้ viod 
   async function getUser(): Promise<user> {
      const response = await fetch("https://jsonplaceholder.typicode.com/users/6")
      const data = await response.json()
      return data
   }
   getUser().then((user) => {
      console.log("user DATA : ", user.phone )
   })
}