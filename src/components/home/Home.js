import { Container, Card, Button } from "react-bootstrap"
import React, {useEffect, useState} from "react";
import { ItemList } from "../itemlist/ItemList";
import { Header } from "../header/Header";
import { TopPan } from "../topPan/TopPan";

export const Home = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
     fetch("https://dispatch.whizti.com/api/publication/746")
      .then((response) => response.json())
      .then((json) => {
       // console.log("API response:", json);
        setData(json);
      });
  }, []);

  //console.log(data[0]);
  const categories = data?.response?.categories;

  return (
   
   <>
    <Header />
    <TopPan />
      {categories?.length ? (
              categories.map((cat, idx) => (
          <Container key={cat.id} className="mt-5 ">
              <div key={cat.id}><h1>{cat?.label ?? JSON.stringify(cat)}</h1> </div>
             <ItemList  catid={cat.id}/>
         </Container>
         
          ))
            ) : (
              <span>No categories found</span>
            )}
      </>
  )
}
