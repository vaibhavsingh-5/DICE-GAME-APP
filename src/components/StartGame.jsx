import React from 'react';
import styled from 'styled-components';

const StartGame = ({ toggle }) => {
  return (
    <Container>
      <div>
        <img src="/images/dices.png" alt="Dice" />
      </div>
      <div className="content">
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  );
};

export default StartGame;

const Container = styled.div`
  max-width: 1180px;
  height: 100vh;
  display: flex;
  margin: 0 auto;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    height: auto;
  }

  .content {
    margin-left: 20px;

    h1 {
      font-size: 60px;
      white-space: nowrap;
      margin-bottom: 20px;
    }
  }
`;

const Button = styled.button`
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  background-color: black;
  color: white;
  border: none;
  border-radius: 5px;

  &:hover {
    background-color: gray;
  }
`;
