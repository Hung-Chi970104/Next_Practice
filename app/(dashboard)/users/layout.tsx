type Props = {children: React.ReactNode}

function Layout({children}: Props) {
    return ( 
        <>
        <h1>Layout</h1>
        {children}
        </>
     );
}

export default Layout;