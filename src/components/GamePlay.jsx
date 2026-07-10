import { useState } from 'react';
import NumberSelector from './NumberSelector';
import TotalScore from './TotalScore';
import styled from 'styled-components';
import RoleDice from './RoleDice';
import Rules from './Rules'; // Ensure this import is correct based on your file structure

const GamePlay = () => {
  const [score, setScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState("");
  const [showRules, setShowRules] = useState(false); // Added state for showing rules

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const rollDice = () => {
    if (!selectedNumber) {
      setError("You have not selected any number");
      return;
    }
    
    const newDiceValue = generateRandomNumber(1, 6);
    setCurrentDice(newDiceValue);

    if (selectedNumber === newDiceValue) {
      setScore((prev) => prev + newDiceValue);
    } else {
      setScore((prev) => prev - 2);
    }

    setSelectedNumber(null);
    setError("");
  };

  const resetGame = () => {
    setScore(0);
    setSelectedNumber(null);
    setCurrentDice(1);
    setError("");
  };

  const toggleRules = () => {
    setShowRules(prev => !prev); // Function to toggle rules visibility
  };

  return (
    <MainContainer>
      <div className="top_section">
        <TotalScore score={score} />
        <NumberSelector
          error={error}
          setError={setError}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <RoleDice currentDice={currentDice} rollDice={rollDice} />
      <div className="btns">
        <Button onClick={resetGame}>Reset Score</Button>
        <Button onClick={toggleRules}>{showRules ? "Hide Rules" : "Show Rules"}</Button> {/* Toggle rules button */}
      </div>
      {showRules && <Rules />} {/* Conditionally render rules */}
    </MainContainer>
  );
};

export default GamePlay;

const MainContainer = styled.main`
  padding-top: 70px;

  .top_section {
    display: flex;
    justify-content: space-around;
    align-items: end;
  }

  .btns {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }
`;

const Button = styled.button`
  padding: 10px 20px;
  margin: 5px;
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

