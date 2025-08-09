import Link from "next/link";

export default function Users (){
    return (
        <>
        <h1>Dashboard Users</h1>
        <ul>
            <li><Link href="1">User 1</Link></li>
            <li><Link href="2">User 2</Link></li>
            <li><Link href="3">User 3</Link></li>
            <li><Link href="4">User 4</Link></li>
        </ul>
        </>
    )
}