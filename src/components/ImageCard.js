import React from "react";
import styled from "styled-components";

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`;

const Card = styled.div`
  background-color: #1f2937;
  border-radius: 10px;
  overflow: hidden;
  text-align: center;
  margin: 1rem;
  flex: 1 1 calc(33% - 2rem);
  display: flex;
  flex-direction: column;
   @media (max-width: 900px) {
    flex: 1 1 calc(50% - 2rem);
  }

  @media (max-width: 600px) {
    flex: 1 1 100%;
  }
`;


const Image = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  margin-top: 1rem;
`;

const Title = styled.h4`
  margin: 0.5rem 0;
`;

const Date = styled.p`
  font-size: 0.9rem;
  color: #9ca3af;
  margin-bottom: 0.5rem;
`;

function ImageCard({ image }) {
  return (
    <Card>
      <Image src={image.url} alt={image.title} />
      <Title>{image.title}</Title>
      <Date>{image.date}</Date>
    </Card>
  );
}

export default ImageCard;