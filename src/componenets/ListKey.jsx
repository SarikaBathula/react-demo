function ListKey() {
  const employees = [
    { id: 101, name: 'Rahul', salary: 50000 },
    { id: 102, name: 'Amit', salary: 75000 },
    { id: 103, name: 'Priya', salary: 85000 },
  ];

  return (
    <main>
      <h1>Employee List</h1>
      <table>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default ListKey;
