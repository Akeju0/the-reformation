import React from 'react';

const dressCollection = [
  {
    id: 1,
    name: "Bianca Silk Dress",
    price: "₦ 553,900",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318870-CHN.json",
  },
  {
    id: 2,
    name: "Elana Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318630-BWW.json",
  },
  {
    id: 3,
    name: "Ava Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1319186-AFE.json",
  },
  {
    id: 4,
    name: "Nina Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1319049-BNU.json",
  },
];

function DressCollection() {
  return (
    <div className='grid grid-cols-1 my-20 sm:grid-cols-2 md:grid-cols-4 gap-6'>
      {dressCollection.map((dress) => (
        <div key={dress.id} className='text-center bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300'>
          <img src={dress.image} alt={dress.name} className="w-full h-[560px] object-cover transition-transform duration-500 hover:scale-105" width="200" />
          <h3 className="mt-4 text-base font-medium">{dress.name}</h3>
          <p>{dress.price}</p>
        </div>
      ))}
    </div>
  );
}

export default DressCollection;
