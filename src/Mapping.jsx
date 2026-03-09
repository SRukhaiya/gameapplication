function Mapping(){
    const user=["lavanya","bharathi","pooja","pooja"];
    // const datas=[
    //     {
    //     id:1,
    //     name:"sayed",
    //     email:"sayed@gmail.com"
    //     },
    //      {
    //     id:2,
    //     name:"priya",
    //     email:"priya@gmail.com"
    //     }
    // ]

    return(
        <ul>
            {user.map(el=>
            <li key={el.id}>{el}</li>
            )}
        </ul>
    )
}

export default Mapping;