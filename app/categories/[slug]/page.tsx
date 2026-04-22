"use client";
import axios from "axios";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";

const CategoriesSingle = () => {
  const params = useParams();
  const [data, setData] = useState([]);

  useEffect(() => {
    axios(`http://localhost:3001/${params.slug}`).then((res) =>
      setData(res.data),
    );
  }, []);

  return (
    <div>
      {data.map(({ id, title, price, img, rating, review, details }) => (
        <div>
          <div
            style={{
              backgroundImage: `url(${img})`,
              width:"15%",
              height:"300px",
              display:"flex",
              justifyContent:"end",
              alignItems:'end',
              padding:"10px"
            }}
            className="w-[30%] h-[600px]"
          >
            <CiHeart className="tex-4xl"
            style={{
                fontSize:"50px",
                backgroundColor:"white",
                borderRadius:"50%",
                padding:"10px"
            }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoriesSingle;
