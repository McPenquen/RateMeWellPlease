import './style.css'

import Matter from 'matter-js'

import {getCSSVar, getRandomNumberInRange} from './helpers.ts'

const app = document.querySelector<HTMLDivElement>('#app');

if (app)
{
  // colours
  const windowColour = getCSSVar('--window-bg', '#ffffff');
  const groundColour = getCSSVar('--temp3', '#ffffff');
  const smallGuysColour = getCSSVar('--bg', '#ffffff');

  const width = 864;
  const height = 564;

  const engine = Matter.Engine.create();

  const render = Matter.Render.create(
    {
      element: app, 
      engine,
      options: 
      {
        width,
        height,
        wireframes: false,
        background: windowColour,
      }
    },
  );

  // Border boxes

  const wallThickness = 100;
  const visibleWallThickness = 3;

  const ground = Matter.Bodies.rectangle(width / 2, height - visibleWallThickness + wallThickness / 2, width, wallThickness,
    {
      isStatic: true,
      render : {fillStyle: groundColour},
    }
  );

  const ceiling = Matter.Bodies.rectangle(width / 2, visibleWallThickness - wallThickness / 2, width, wallThickness,
    {
      isStatic: true,
      render : {fillStyle: groundColour},
    }
  );

  const rightWall = Matter.Bodies.rectangle(width - visibleWallThickness + wallThickness / 2, height / 2, wallThickness, height,
    {
      isStatic: true,
      render : {fillStyle: groundColour},
    }
  );

  const leftWall = Matter.Bodies.rectangle(visibleWallThickness - wallThickness / 2, height / 2, wallThickness, height,
    {
      isStatic: true,
      render : {fillStyle: groundColour},
    }
  );

  // Physical buttons

  // Draggable litle guys
  const characters: Matter.Body[] = [];
  const xLocations: number[] = [];
  const characterRadius = 12;
  const maxAttempts = 1;
  const minSpacing = characterRadius * 2 + 1;

  for (let index = 0; index < 6; index++) 
  { 
    let xLocation = getRandomNumberInRange(visibleWallThickness + characterRadius, width - visibleWallThickness - characterRadius);
    for (let j = 0; j < maxAttempts; j++) 
    {
      if (xLocations.every((x) => Math.abs(x - xLocation) >= minSpacing))
      {
        break;
      }
      xLocation = getRandomNumberInRange(visibleWallThickness + characterRadius, width - visibleWallThickness - characterRadius);
    }

    xLocations.push(xLocation);
    const randomHeightDif = getRandomNumberInRange(0, 20);
     const character = Matter.Bodies.circle(xLocation , height - 50 - randomHeightDif, characterRadius, 
      {
        restitution: 0.2,
        friction: 0.2,
        render: {fillStyle: smallGuysColour}
      }
    );
    characters.push(character);
  }

  // Mouse handling
  const mouse = Matter.Mouse.create(render.canvas);
  const mouseConstraint = Matter.MouseConstraint.create(
    engine, 
    {
      mouse,
      constraint:
      {
        stiffness: 0.2,
        render: {visible: false}
      }
    }
  );

  render.mouse = mouse;

  // Canvas
  render.canvas.style.display = 'block';

  Matter.Composite.add(engine.world,[ground, ceiling, rightWall, leftWall, ...characters, mouseConstraint]);

  Matter.Render.run(render);
  const runner = Matter.Runner.create();

  Matter.Runner.run(runner, engine);
}