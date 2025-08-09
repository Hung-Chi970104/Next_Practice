type User = {
    params: {
        id: string
    }
}

export default async function User(props: User) {
    const id = await props.params.id;
    return (
        <h1>User Profile: {id}</h1>
    )
}