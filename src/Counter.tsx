import React, { Component } from 'react';

// Step 1: Define Props interface (empty here but required for typing)
interface CounterProps {}

// Step 2: Define State interface
interface CounterState {
  count: number; // count must be a number
}

// Step 3: Extend Component with Props & State types
class Counter extends Component<CounterProps, CounterState> {
  constructor(props: CounterProps) {
    super(props);
    // Step 4: Initialize state with correct types
    this.state = {
      count: 0
    };
  }

  // Step 5: Use arrow function with type inference
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;