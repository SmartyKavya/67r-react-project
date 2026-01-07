import Card from "./card"

let arr=[{color:"#e84a5f",name:"zomato", img:"https://play-lh.googleusercontent.com/Zqv3j3gWCWrxuHW1VkRKNWso3beRsrwPCj58kG_Ile6iGGSf1YfkPYhKExXKY7_L0lU"}
      ,{color:"#f1b963",name:"Blinkit", img:"https://upload.wikimedia.org/wikipedia/commons/2/2a/Blinkit-yellow-rounded.svg"}
      ,{color:"#8594e4",name:"District",img:"https://pbs.twimg.com/profile_images/1947587772170309633/veZFk3mg_400x400.jpg"}
      ,{color:"#906387",name:"hyperpure", img:"https://yt3.googleusercontent.com/5kmnxKcMfdbNP2n5MHoShPFFDjqUkZ5lgF7vrpg4FvvxxCa0U3hTNSlvg932HcfWw2dcofeu=s900-c-k-c0x00ffffff-no-rj"}
      ]

function Layout(){
    return(<div>
        <h1>POWERING INDIAN's CHANGING LIFESTYLES</h1>
            <div style={{display:"flex"}}>
              {/* <Card asserts={{color:"#e84a5f",name:"zomato", img:"https://play-lh.googleusercontent.com/Zqv3j3gWCWrxuHW1VkRKNWso3beRsrwPCj58kG_Ile6iGGSf1YfkPYhKExXKY7_L0lU"}} />
              <Card asserts={{color:"#f1b963",name:"Blinkit", img:"https://upload.wikimedia.org/wikipedia/commons/2/2a/Blinkit-yellow-rounded.svg"}}/>
              <Card asserts={{color:"#8594e4",name:"District",img:"https://pbs.twimg.com/profile_images/1947587772170309633/veZFk3mg_400x400.jpg"}}/>
              <Card asserts={{color:"#a55233",name:"hyperpure", img:"https://play-lh.googleusercontent.com/W9H0MIk4xIdL8HNxXd69bJPxezUEISJAzn2YzORu4guBVD-B7CA1FP8RVAIaHSZqqw"}}/> */}
              {arr.map((item,index)=><Card asserts={item} key={index}/>)}
            </div>
    </div>
    )
}

export default Layout