import Nav from "./component/Nav"
import Hero from "./component/Hero"
import Card from "./component/Card"
import ImageSection from "./component/ImageSection"
import DressCollection from "./component/DressCollection"
import React from 'react'
import Footer from "./component/Footer"
import './index.css'


const images = [
    { image: "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_1440/v1/home%20banner%202025/10.24.Paris-Refresh.Desktop%20(1)?_i=AH",

       title :"Shop new"
       },
   
  ];


// Example product data

const firstCollection = [
  
  {
    id: 1,
    name:" New",
    
    image:
      "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_800/v1/home%20banner%202025/homepage%20content%20tiles%202025/1319155.1.VANILLA_ROSE?_i=AH",
  },
  {
    id: 2,
    name: "Sheos",
    
    image:
      "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_800/v1/home%20banner%202025/homepage%20content%20tiles%202025/1319305.1.CHIANTI_SATIN?_i=AH",
  },
  {
    id: 2,
    name: "Date Night",
     
    image:
      "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_800/v1/home%20banner%202025/homepage%20content%20tiles%202025/1314815.1.BLACK_DOT?_i=AH",
  },
  {
    id: 2, 
    name: "Bestsellers",
    image:
      "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_800/v1/home%20banner%202025/homepage%20content%20tiles%202025/1319262.1.CHIANTI?_i=AH",
  },

];

const secondCollection = [
  
  {
    id: 1,
    name: "Irene cashmere Sweater& Scarf Set",
    price: "#346,700",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318870-CHN.json",
  },
  {
    id: 2,
    name: "Chloe Two Piece",
    price: "₦ 473,900",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318630-BWW.json",
  },
  {
    id: 2,
    name: "Charlee Low Rise Straight",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1319117-BCL.json",
  },
  {
    id: 2,
    name: "Elana Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318841-ZEB.json",
  },
  

];


const gown = [
    { image: "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_1920/v1/Creative%20Landing%20Pages/Camille%20Rowe/SHOT_02_189_V1?_i=AH",

       title :"Reformation plus Camille Rowe"
       },
  
  {
    
  },
  
  ];


const App = () => {
  return (
    <>
    <Nav />
    <Hero />
 <Card products={firstCollection} sectionTitle="Being naked is the #1 most sustainable option. We’re #2" />

 <ImageSection images={images}/>

 <div className="flex flex-col items-center">
  {/* Card grid */}
  <Card products={secondCollection} sectionPrice />

  {/* Centered button */}
  <button className="border border-black bg-white text-black px-8 py-2  flex justify-center items-center hover:bg-black hover:text-white transition mb-6">
    Show more
  </button>
  <ImageSection images={gown}/>

  <div className="flex flex-col items-center"></div>
  <DressCollection/>

</div>

    <Footer/>

    </>

  )
}
export default App;






