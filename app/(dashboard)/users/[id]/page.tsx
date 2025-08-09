async function UserDetails({params}: {params: Promise<{id:string}>}) {
    const {id} = await params
    return ( 
        <h1>User Details {id}</h1>
     );
}

export default UserDetails;