export default function InputField() {
  return (
    <div className="inputField">
      <label htmlFor="taskInput">
        <h5>Task</h5>
      </label>
      <input
        type="text"
        id="taskInput"
        name="taskContent"
        placeholder="Enter a task"
      />
    </div>
  );
}
