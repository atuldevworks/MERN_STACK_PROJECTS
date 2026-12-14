

function Parent({name,roll}){

    return(

        <Child name={name} roll={roll}></Child>
    )
}


function Child({name,roll}){
    return (

        <>
        <div>{name}</div>
        <p>{roll}</p>
        <br />

        
        </>

    )
}


export default Parent;

