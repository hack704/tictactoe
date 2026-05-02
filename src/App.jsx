//a component is a piece of reusable code that represents a part of a user interface. 
//components are used to render , manage and update the ui elements in your application
//react is writtem in jsx which is combination of html and js

import './App.css';
import { useState } from 'react';


//react have props which allows you to create a reusable component to avoid messy , duplicate code

function Square({value, onSquareClick}){
  // we pass the props same as the arguments we pass in function defining the oly difference is they are passed with curly braces also
  // onSquareClick is a prop that we use as a function for the board state to update because without the trigger the board state for the each square wont ipdate automatically
  // we use curly braces to perform any js expression and access the props passed in the function intialisation
  return (
    <button className="square" onClick={onSquareClick}>{value}</button>
  );
}
 function Board({ xIsNext, squares, onPlay }){
  // rendering of square components i.e displaying on the screen 
  //we pass the props in these rendered components which is in the parent component (board) and child component is square
 
/*In React, it’s conventional to use onSomething names for props which represent events and handleSomething for the function definitions which handle those events.*/


  function handleClick(i){

    //Each time a player moves, xIsNext (a boolean) will be flipped to determine which player goes next and the game’s state will be saved. You’ll update the Board’s handleClick function to flip the value of xIsNext
    if (calculatingWinner(squares) || squares[i]){
      return; // for the game no to maipulate already x and o 
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

const winner = calculatingWinner(squares);
let status ;
if(winner){
  status = "Winner:" +winner;
}
else{
  status = "Next player: " +(xIsNext? "X" :"O");
}
// we have to pass the props value as shown below
// to make the ui interactive we van use the event handling 
//in which we can pass the functions that we made for after the event to happen
// these functions are just to be refered and not execute other wise the function will execute without the event to be happened
// by calling the set function from the onclick handler we tell react to re-render that square component whenever its button is clicked
// each square has its own state: the value stored in each square is completely independent of the others
// when you call the set function from the component, react will automatically update the child components inside too


// the arrow function beats the infinite loop prob and make the code compact rather than creating a function for every element and then executing thr handleclick function for every index

  return(
    <>
    <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} /> 
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

function calculatingWinner(squares){
  const lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for(let i= 0; i <lines.length;i++){
    const [ a,b,c] = lines[i];
    if(squares[a] && squares[c] ===squares[b] && squares[a] === squares[c]){
      return squares[a];
    }
  }
  return null;
}


//Main function

export default function Game() { 


// the useState is a special function that we call from the component to let it remeber things. it lets to store the current value of the square in the state and change it when the square is clicked
//Even though the "whole component" re-renders in code, React is smart enough to only update the actual pixels on the screen that actually changed.
//when we use state the in the parent component the then whole of the coponent is re-rendered and the child componets are able to interact with eachother as they have information about the other children
// helps us in checking the winner and the turns
// The parent component can pass that state back down to the children via props.


  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}



/*Let’s recap what happens when a user clicks the top left square on your board to add an X to it:
Clicking on the upper left square runs the function that the button received as its onClick prop from the Square. The Square component received that function as its onSquareClick prop from the Board. The Board component defined that function directly in the JSX. It calls handleClick with an argument of 0.
handleClick uses the argument (0) to update the first element of the squares array from null to X.
The squares state of the Board component was updated, so the Board and all of its children re-render. This causes the value prop of the Square component with index 0 to change from null to X.
In the end the user sees that the upper left square has changed from empty to having an X after clicking it.*/


//Immutability makes complex features much easier to implement. Later in this tutorial, you will implement a “time travel” feature that lets you review the game’s history and “jump back” to past moves. This functionality isn’t specific to games—an ability to undo and redo certain actions is a common requirement for apps. Avoiding direct data mutation lets you keep previous versions of the data intact, and reuse them later.
//Immutability makes it very cheap for components to compare whether their data has changed or not