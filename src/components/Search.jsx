export default function Search({ onClick }) {
  return (
    <>
      <label htmlFor="query">Input a theme</label>
      <br />
      <input type="text" id="query" />
      <button onClick={onClick}>Search</button>
    </>
  );
}
