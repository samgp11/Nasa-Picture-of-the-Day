import React from "react";
import { useFetchApodLastWeek } from "../hooks/useFetchApod";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import ImageCard from "../components/ImageCard";
import styled from "styled-components";

const Container = styled.div`
  padding: 2rem;
`;

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`;

function Gallery() {
  const { data: gallery, loading, error } = useFetchApodLastWeek();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <Container>
      <h2>Galería de la última semana</h2>
      <Grid>
        {gallery && gallery.map((img) => <ImageCard key={img.date} image={img} />)}
      </Grid>
    </Container>
  );
}

export default Gallery;