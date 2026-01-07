import React from 'react'

class CounterApp extends React.Component{
    state={
        a:0
    }
    increment=()=>{
        console.log("increment is triggered",this.state.a)
        // this.state.a+=1
        this.setState({a:this.state.a+1})
    }
    decrement=()=>{
        console.log("decrement is triggered",this.state.a)
        // this.state.a-=1
        this.setState({a:this.state.a-1})
    }
    render(){
        return(<div style={{display:"flex"}}>
        {/* <h1>This is Counter app</h1> */}
        
        <button onClick={this.decrement}>decrement</button>
        <h2>count :{this.state.a} </h2>
        <button onClick={this.increment}>increment</button>
        </div>)
    }
}
export default CounterApp