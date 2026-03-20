import { useState } from "react";



export function Cats() {
  const [cats, setCats] = useState(0);

  useState(() => {
    fetch("https://mediacollege.dev/api/cats/")
      .then(response => response.json())
        .then(data => setCats(data.length))
      .catch(err => console.error(error));
  }, []);

  return <div>{cats}</div>;
}

 
   
   



