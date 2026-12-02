import PropsUsingDestructuring from './Props_using_destructuring.jsx'

function Employees() {
  return (
    <main>
      <h1>Employee Details</h1>
      <p>Employee records passed into a component using destructured props.</p>
      <PropsUsingDestructuring id={101} name="Rahul" salary={50000} />
      <PropsUsingDestructuring id={102} name="Amit" salary={75000} />
    </main>
  );
}

export default Employees;
