import React, { useState } from "react";
import { useFetchApodByDate } from "../hooks/useFetchApod";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import styled from "styled-components";

const Container = styled.div`
  padding: 2rem;
  text-align: center;
`;

const Form = styled.form`
  margin: 1rem 0;
`;

const Input = styled.input`
  padding: 0.5rem;
  font-size: 1rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-right: 0.5rem;

  @media (max-width: 600px) {
    display: block;
    margin: 0 auto 1rem auto;
    width: 80%;
  }
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  font-size: 1rem;
  background-color: #60a5fa;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;

  &:hover {
    background-color: #3b82f6;
  }

  @media (max-width: 600px) {
    display: block;
    margin: 0 auto;
  }
`;

const Image = styled.img`
  max-width: 100%;
  border-radius: 10px;
  margin-top: 1rem;
`;

function Search() {
  const [date, setDate] = useState("");
  const { data: searchResult, loading, error } = useFetchApodByDate(date);

  const handleSubmit = (e) => e.preventDefault(); // el fetch ocurre automáticamente con el hook

  return (
    <Container>
      <h2>Buscar por fecha</h2>
      <Form onSubmit={handleSubmit}>
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <Button type="submit">Buscar</Button>
      </Form>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {searchResult && (
        <div>
          <h3>{searchResult.title}</h3>
          <Image src={searchResult.url} alt={searchResult.title} />
          <p>{searchResult.explanation}</p>
          <p><strong>Fecha:</strong> {searchResult.date}</p>
        </div>
      )}
    </Container>
  );
}

export default Search;