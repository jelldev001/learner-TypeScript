type Props = {}
// ถ้าเป๋นข้อมูลที่มีโครงสร้างซับซ้อน เราสามารถสร้าง interface เพื่อกำหนดโครงสร้างของข้อมูลได้
import {User} from "../../../types/user"
async function fetcUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  if (!res.ok) {
    throw new Error("Network response was not ok")
  }
  console.log(res)
  return res.json()
}


export default async function UserPage({ }: Props) {
  const users = await fetcUsers()
  return (
    <>
      <h1>User List</h1>
      <table className="table-auto w-full border-collapse ">
        <tbody>
          <tr className="bg-gray-300 border-2">
            <th className="border-2">ID</th>
            <th className="border-2">Name</th>
            <th className="border-2">Email</th>
            <th className="border-2">Company</th>
            <th className="border-2">Website</th>
          </tr>

          {users.map(user => (
            <tr key={user.id} className="border-2">
              <td className="bg-yellow-50 border-2">{user.id}</td>
              <td className="bg-yellow-50 border-2">{user.name}</td>
              <td className="bg-orange-300 border-2">{user.email}</td>
              <td className="bg-orange-300 border-2">{user.company.name}</td>
              <td className="border-2 bg-amber-300">{user.website}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}