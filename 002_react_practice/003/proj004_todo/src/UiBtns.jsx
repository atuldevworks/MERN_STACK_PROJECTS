

function UiBUttons(obj){
    return (
            <>
                <button onClick={obj.func} className={obj.cls}>{obj.txt}</button>
            </>

    )
}



export default UiBUttons