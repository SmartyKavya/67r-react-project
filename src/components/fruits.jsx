import React from "react"

function Items(b){
    console.log(b.items)
    return(
        <>
            {b.items.map((val,index,arr)=><li key={index}>{val}</li>)}
        </>
    )
}

function OrderedList(a){
    console.log(a)
    return(<ol>
        <Items items={a.fruits}/>
    </ol>)
}
export default OrderedList //default export

export function UnorderedList(a){ //named export
    return(<ul>
        <Items items={a.fruits}/>
    </ul>)
}