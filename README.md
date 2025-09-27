1. What is JSX, and why is it used?

Ans: JSX stands for JavaScript XML. It allows us to write HTML-like code inside JavaScript. It makes the code easier to read and helps to combine HTML and JavaScript in React.

2. What is the difference between State and Props?

Ans:

State: Data stored inside a component, can be changed (mutable).

Props: Data passed from parent to child component, cannot be changed (immutable).

3. What is the useState hook, and how does it work?

Ans: The useState hook is used to add state in a functional component.
It returns two things:

The current value of the state.

A function to update that value.

Example:

const [count, setCount] = useState(0);

4. How can you share state between components in React?

Ans:

Lift state up: Keep the state in the parent component and pass it to children using props.

Context API: Share state globally with multiple components without passing props manually.

5. How is event handling done in React?

Ans: In React, events are handled using functions. Event names are written in camelCase and functions are passed inside { }.

Example:

function MyButton() {
function handleClick() {
alert("Button clicked!");
}
return <button onClick={handleClick}>Click Me</button>;
}
