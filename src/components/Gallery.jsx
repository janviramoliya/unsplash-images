import { useQuery } from "@tanstack/react-query";
import React from "react";
import axios from "axios";
import { useSearchTerm } from "../context";

const Gallery = () => {
  const { searchTerm } = useSearchTerm();
  const url = `https://api.unsplash.com/search/photos/?client_id=dpbukQX7hVEN22Jw_lcDEluJOtCygSYiq9Y2wcBjIIM&query=${searchTerm}`;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["images", searchTerm], // passing searchTerm, so that whenever searchTerm is updated, request should be hit again
    queryFn: async () => {
      const result = await axios.get(url);
      return result.data;
    },
  });

  return (
    <section className="image-container">
      {isLoading && <h2>Loading...</h2>}
      {isError && <h2>{error}</h2>}
      {data?.results.length == 0 && <h2>No results found... </h2>}
      {data?.results &&
        data.results.map((image) => {
          const { id, urls, alt_description } = image;
          console.log(image);
          return (
            <img
              src={urls.regular}
              alt={alt_description}
              key={id}
              className="img"
            />
          );
        })}
    </section>
  );
};

export default Gallery;
