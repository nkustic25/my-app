function formatName(user) {
  return user.firstName + ' ' + user.lastName;
}

  const user = {
    firstName: 'Pei-zhen',
    lastName: 'Liu'
  };

  function Greeting() {
    return (
      <h1>
        Hello, {formatName(user)}!
      </h1>
    );
  }

  export default Greeting;