import React from 'react';

// Step 1: Define props type
interface GreetingProps {
  name: string;
}

// Step 2: Functional component with typed props
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;