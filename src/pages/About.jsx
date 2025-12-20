export const About = () => {
  const key = import.meta.env.VITE_MY_SECRET;
  return (
    <>
      <h1>About Page</h1>
      <h2>{key}</h2>
    </>
  );
};
