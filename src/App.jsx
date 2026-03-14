import React, { useState } from 'react';

function App() {
  const [northEastScore, setNorthEastScore] = useState(0);
  const [southWestScore, setSouthWestScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);
  const [resultText, setResultText] = useState("Your result is...");
  const [disabledQuestions, setDisabledQuestions] = useState({
    q1: false,
    q2: false,
    q3: false,
    q4: false,
    q5: false
  });

  const handleNorthEast = (qKey) => {
    if (disabledQuestions[qKey]) return;
    const newCount = questionCount + 1;
    const newNEScore = northEastScore + 1;
    setNorthEastScore(newNEScore);
    setQuestionCount(newCount);
    setDisabledQuestions(prev => ({ ...prev, [qKey]: true }));

    if (newCount === 5) {
      updateResult(newNEScore, southWestScore);
    }
  };

  const handleSouthWest = (qKey) => {
    if (disabledQuestions[qKey]) return;
    const newCount = questionCount + 1;
    const newSWScore = southWestScore + 1;
    setSouthWestScore(newSWScore);
    setQuestionCount(newCount);
    setDisabledQuestions(prev => ({ ...prev, [qKey]: true }));

    if (newCount === 5) {
      updateResult(northEastScore, newSWScore);
    }
  };

  const handleQ5Cities = () => {
    if (disabledQuestions.q5) return;
    const newCount = questionCount + 1;
    setQuestionCount(newCount);
    setDisabledQuestions(prev => ({ ...prev, q5: true }));

    if (northEastScore >= 3) {
      setResultText("You belong in the West!");
    } else if (newCount === 5) {
      updateResult(northEastScore, southWestScore);
    }
  };

  const handleQ5Nature = () => {
    if (disabledQuestions.q5) return;
    const newCount = questionCount + 1;
    setQuestionCount(newCount);
    setDisabledQuestions(prev => ({ ...prev, q5: true }));

    if (southWestScore >= 3) {
      setResultText("You belong in the South East!");
    } else if (newCount === 5) {
      updateResult(northEastScore, southWestScore);
    }
  };

  const updateResult = (ne, sw) => {
    if (ne > sw) {
      setResultText("You belong in the North East!");
    } else if (sw > ne) {
      setResultText("You belong in the South West!");
    } else {
      setResultText("You belong in the Mid-West!");
    }
  };

  const handleRestart = () => {
    setNorthEastScore(0);
    setSouthWestScore(0);
    setQuestionCount(0);
    setResultText("Your result is...");
    setDisabledQuestions({
      q1: false,
      q2: false,
      q3: false,
      q4: false,
      q5: false
    });
  };

  return (
    <>
      <header>
        <h1>Which region of the United States do you belong in!</h1>
        <p>Choose the answer that best suits you.<br /> (All 5 regions possible to get)</p>
        <br />
        <br />
        <img id="map" src="assets/Regions_of_the_United_States.png" alt="Map of US regions." width="500px" />
      </header>

      <main>
        <h2>Which climate do you like the best? (or can tolerate)</h2>
        <div className="question">
          <div className="answer-choice">
            <img src="assets/Q1A1.jpeg" alt="A street on the right side of the image, shoveled snow sits on its either side, buildings aligned on the left and right sides of the street with many windows; a triangular street sign shows a stick figure shoveling snow." />
            <br />
            <button id="q1a1" disabled={disabledQuestions.q1} onClick={() => handleNorthEast('q1')}>I love winters and snow</button>
          </div>
          <div className="answer-choice">
            <img src="assets/Q1A2.jpeg" alt="A woman with straight long black hair gazing into the busy street with many shops on its sides; many cars and people are moving on the street." />
            <br />
            <button id="q1a2" disabled={disabledQuestions.q1} onClick={() => handleSouthWest('q1')}>I love summers and tank tops</button>
          </div>
        </div>

        <h2>What do you like more?</h2>
        <div className="question">
          <div className="answer-choice">
            <img src="assets/Q2A1.jpeg" alt="Four tacos, green sauce, and two green lemon halves on a napkin on a yellow plate; another yellow plate left of this one has some green veggies and some other stuff. Chopped up green, orange, and purple veggies, along with other kinds of sauces in tiny bowls lie above the yellow plates in the image. A yellow soda named Pineapple soda by the brand ‘Jarritos’ is placed on the top right corner of the image." />
            <br />
            <button id="q2a1" disabled={disabledQuestions.q2} onClick={() => handleSouthWest('q2')}>Tacos</button>
          </div>
          <div className="answer-choice">
            <img src="assets/Q2A2.jpeg" alt="A pizza with black olives and green basil lies on top of a wooden slate, which in turn is placed on a wooden table. A wooden box, what looks like a picnic basket, appears in the top left corner of the image and is placed upon a white cloth." />
            <br />
            <button id="q2a2" disabled={disabledQuestions.q2} onClick={() => handleNorthEast('q2')}>Pizza</button>
          </div>
        </div>

        <h2>Would you rather go camping or stay indoors?</h2>
        <div className="question">
          <div className="answer-choice">
            <img src="assets/Q3A1.jpeg" alt="Two girls sitting on a camping sofa in front of the camp-fire, camera looks from the back (perspective view). The sofa is placed upon a purple sheet. The girls are looking towards a forest with tall thin green trees; a camping lamp lies on their right, with twigs on their left." />
            <br />
            <button id="q3a1" disabled={disabledQuestions.q3} onClick={() => handleSouthWest('q3')}>Camping</button>
          </div>
          <div className="answer-choice">
            <img src="assets/Q3A2.jpeg" alt="In the corner of a balcony with glass doors/windows, lies a cozy white blanket on its floor; books lie on top of two wooden slates, on top of which is a coffee mug and a burning candle. A thin black pillar cuts off in the middle of the image; a car’s reflection can also be seen in the glass door/window." />
            <br />
            <button id="q3a2" disabled={disabledQuestions.q3} onClick={() => handleNorthEast('q3')}>Indoors, obviously!</button>
          </div>
        </div>

        <h2>Do you like accents?</h2>
        <div className="question">
          <div className="answer-choice">
            <img src="assets/Q4A1.jpeg" alt="Many newspapers and magazines with text in different languages, to show diversity in speech. The suuroundings are made of wood stuff and it looks like the papers are kept on a wooden desk on a stall to sell them." />
            <br />
            <button id="q4a1" disabled={disabledQuestions.q4} onClick={() => handleSouthWest('q4')}>Duh!</button>
          </div>
          <div className="answer-choice">
            <img src="assets/Q4A2.jpeg" alt="A white brunette lady, with a pink hair streak, looks confused." />
            <br />
            <button id="q4a2" disabled={disabledQuestions.q4} onClick={() => handleNorthEast('q4')}>I'm sorry, couldn't understand you.</button>
          </div>
        </div>

        <h2>Do you like to be near bustling cities or calm nature?</h2>
        <div className="question">
          <div className="answer-choice">
            <img src="assets/Q5A1.jpeg" alt="" />
            <br />
            <button id="q5a1" disabled={disabledQuestions.q5} onClick={handleQ5Cities}>Cities</button>
          </div>
          <div className="answer-choice">
            <img src="assets/Q5A2.jpeg" alt="" />
            <br />
            <button id="q5a2" disabled={disabledQuestions.q5} onClick={handleQ5Nature}>Nature</button>
          </div>
        </div>

        <h2 id="result">{resultText}</h2>
        <button id="restart" onClick={handleRestart}>Restart</button>
      </main>
    </>
  );
}

export default App;
