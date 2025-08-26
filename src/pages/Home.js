import React from "react";
import { useFetchApodToday } from "../hooks/useFetchApod";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import styled from "styled-components";

const Container = styled.div`
  padding: 2rem;
  text-align: center;
`;

const Image = styled.img`
  max-width: 100%;
  border-radius: 10px;
  margin-top: 1rem;
`;

function Home() {
  const { data: today, loading, error } = useFetchApodToday();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <Container>
      <h2>Imagen del día</h2>
      {today && (
        <>
          <h3>{today.title}</h3>
          <Image src={today.url} alt={today.title} />
          <p>{today.explanation}</p>
        </>
      )}
    </Container>
  );
}

export default Home;