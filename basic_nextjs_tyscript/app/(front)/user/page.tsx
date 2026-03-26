import { Metadata } from "next"
import UserPage from "./User"

export const metadata: Metadata = {
  title: "User Profile | My App",
  description: "View and manage your account information.",
}

type Props = {}
export default function User({}: Props) {
  return <UserPage />
}